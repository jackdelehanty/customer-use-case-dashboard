import { processAccessLogRequest } from '../server/access-log-handler.mjs'

export default async function handler(request, response) {
  const body = typeof request.body === 'string' ? request.body : JSON.stringify(request.body ?? {})
  const result = await processAccessLogRequest({
    body,
    headers: request.headers,
    method: request.method,
  })

  response.status(result.status)

  Object.entries(result.headers).forEach(([name, value]) => {
    response.setHeader(name, value)
  })

  response.end(result.body)
}
