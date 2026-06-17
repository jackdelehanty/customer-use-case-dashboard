import { UiPath } from '@uipath/uipath-typescript'
import { Entities } from '@uipath/uipath-typescript/entities'

const defaultEntityId = '00000000-0000-0000-0000-000000000000'
const defaultAllowedOrigins = [
  'https://your-app-host.example.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]
const defaultApprovedEmails = [
  'sales.engineer@uipath.com',
  'customer.sponsor@example.com',
]

let cachedToken = null

const getHeader = (headers, name) => {
  if (!headers) {
    return ''
  }

  if (typeof headers.get === 'function') {
    return headers.get(name) ?? ''
  }

  return headers[name.toLowerCase()] ?? headers[name] ?? ''
}

const parseList = (value, fallback = []) =>
  (value ?? fallback.join(','))
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

const normalizeEmail = (email) => String(email ?? '').trim().toLowerCase()

const sanitize = (value, maxLength) => {
  if (value === null || value === undefined) {
    return ''
  }

  return String(value).trim().slice(0, maxLength)
}

const isAllowedOrigin = (origin) => {
  if (!origin) {
    return true
  }

  const allowedOrigins = parseList(process.env.ACCESS_LOG_ALLOWED_ORIGINS, defaultAllowedOrigins)
  return allowedOrigins.includes('*') || allowedOrigins.includes(origin)
}

const buildCorsHeaders = (origin) => {
  const headers = {
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }

  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }

  return headers
}

const jsonResult = (status, payload, headers = {}) => ({
  body: JSON.stringify(payload),
  headers: {
    'Content-Type': 'application/json',
    ...headers,
  },
  status,
})

const parseJsonPayload = (rawBody) => {
  if (!rawBody) {
    return {}
  }

  if (typeof rawBody === 'object' && !Buffer.isBuffer(rawBody)) {
    return rawBody
  }

  return JSON.parse(Buffer.isBuffer(rawBody) ? rawBody.toString('utf8') : String(rawBody))
}

const getApprovedEmailSet = () => {
  const approvedEmails = parseList(process.env.ACCESS_LOG_APPROVED_EMAILS, defaultApprovedEmails)
  return new Set(approvedEmails.map(normalizeEmail))
}

const getAccessToken = async () => {
  if (process.env.UIPATH_ACCESS_TOKEN) {
    return process.env.UIPATH_ACCESS_TOKEN
  }

  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.accessToken
  }

  const clientId = process.env.UIPATH_CLIENT_ID
  const clientSecret = process.env.UIPATH_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    throw new Error('Missing UIPATH_CLIENT_ID or UIPATH_CLIENT_SECRET.')
  }

  const tokenUrl =
    process.env.UIPATH_TOKEN_URL ?? 'https://cloud.uipath.com/identity_/connect/token'
  const tokenRequestBody = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  })
  const scope = process.env.UIPATH_SCOPE ?? 'DataFabric.Schema.Read DataFabric.Data.Write'

  if (scope) {
    tokenRequestBody.set('scope', scope)
  }

  const response = await fetch(tokenUrl, {
    body: tokenRequestBody,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    method: 'POST',
  })

  if (!response.ok) {
    const errorBody = await response.text()
    throw new Error(`UiPath token request failed with ${response.status}: ${errorBody}`)
  }

  const tokenResponse = await response.json()

  if (!tokenResponse.access_token) {
    throw new Error('UiPath token response did not include an access token.')
  }

  cachedToken = {
    accessToken: tokenResponse.access_token,
    expiresAt: Date.now() + Number(tokenResponse.expires_in ?? 3600) * 1000,
  }

  return cachedToken.accessToken
}

const insertAccessLogRecord = async (record) => {
  if (process.env.ACCESS_LOG_DRY_RUN === 'true') {
    console.info('Access log dry run:', record)
    return
  }

  const accessToken = await getAccessToken()
  const sdk = new UiPath({
    baseUrl: process.env.UIPATH_BASE_URL ?? 'https://api.uipath.com',
    orgName: process.env.UIPATH_ORG_NAME ?? 'your-org-name',
    secret: accessToken,
    tenantName: process.env.UIPATH_TENANT_NAME ?? 'your-tenant-name',
  })
  const entities = new Entities(sdk)

  await entities.insertRecordById(process.env.ACCESS_LOG_ENTITY_ID ?? defaultEntityId, record)
}

const buildRecord = (payload) => ({
  AccessedAt: sanitize(payload.accessedAt, 64) || new Date().toISOString(),
  AppName: sanitize(payload.appName, 128) || 'Customer Opportunity Dashboard',
  AppVersion: sanitize(payload.appVersion, 32),
  Email: normalizeEmail(payload.email),
  EventType: sanitize(payload.eventType, 64) || 'DashboardOpened',
  Host: sanitize(payload.host, 256),
  Path: sanitize(payload.path, 512),
  Referrer: sanitize(payload.referrer, 512),
  SessionId: sanitize(payload.sessionId, 128),
  UserAgent: sanitize(payload.userAgent, 2000),
})

export const processAccessLogRequest = async ({ body, headers, method }) => {
  const origin = getHeader(headers, 'origin')
  const corsHeaders = buildCorsHeaders(origin)

  if (method === 'OPTIONS') {
    return {
      body: '',
      headers: corsHeaders,
      status: 204,
    }
  }

  if (!isAllowedOrigin(origin)) {
    return jsonResult(403, { error: 'Origin is not allowed.' }, corsHeaders)
  }

  if (method !== 'POST') {
    return jsonResult(405, { error: 'Method is not allowed.' }, corsHeaders)
  }

  try {
    const payload = parseJsonPayload(body)
    const email = normalizeEmail(payload.email)

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResult(400, { error: 'A valid email is required.' }, corsHeaders)
    }

    if (!getApprovedEmailSet().has(email)) {
      return jsonResult(403, { error: 'Email is not approved.' }, corsHeaders)
    }

    await insertAccessLogRecord(buildRecord({ ...payload, email }))
    return jsonResult(202, { ok: true }, corsHeaders)
  } catch (error) {
    console.error('Access logging failed:', error)
    return jsonResult(error.status ?? 500, { error: 'Unable to record access event.' }, corsHeaders)
  }
}
