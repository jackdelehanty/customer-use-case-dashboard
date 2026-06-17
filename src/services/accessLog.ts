const accessLogEndpoint = import.meta.env.VITE_ACCESS_LOG_ENDPOINT?.trim()
const sessionStorageKey = 'customer-opportunity-dashboard-session-id'

const createSessionId = () => {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID()
  }

  return `session-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const getSessionId = () => {
  try {
    const existingSessionId = window.sessionStorage.getItem(sessionStorageKey)

    if (existingSessionId) {
      return existingSessionId
    }

    const newSessionId = createSessionId()
    window.sessionStorage.setItem(sessionStorageKey, newSessionId)
    return newSessionId
  } catch {
    return createSessionId()
  }
}

const sendAccessLog = (body: string) => {
  if (!accessLogEndpoint) {
    return
  }

  if (navigator.sendBeacon) {
    const queued = navigator.sendBeacon(
      accessLogEndpoint,
      new Blob([body], { type: 'text/plain;charset=UTF-8' }),
    )

    if (queued) {
      return
    }
  }

  void fetch(accessLogEndpoint, {
    body,
    headers: {
      'Content-Type': 'application/json',
    },
    keepalive: true,
    method: 'POST',
  }).catch(() => {
    // Access logging should never block the customer-facing briefing.
  })
}

export const recordAccessEvent = (email: string) => {
  const payload = {
    email,
    eventType: 'DashboardOpened',
    accessedAt: new Date().toISOString(),
    appName: 'Customer Opportunity Dashboard',
    appVersion: import.meta.env.VITE_APP_VERSION ?? '0.1.0',
    host: window.location.host,
    path: `${window.location.pathname}${window.location.search}${window.location.hash}`,
    referrer: document.referrer,
    sessionId: getSessionId(),
    userAgent: navigator.userAgent,
  }

  sendAccessLog(JSON.stringify(payload))
}
