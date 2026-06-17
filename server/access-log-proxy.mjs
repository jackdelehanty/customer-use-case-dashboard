import http from 'node:http'
import { processAccessLogRequest } from './access-log-handler.mjs'

const port = Number(process.env.PORT ?? 8787)
const maxBodySizeBytes = 16 * 1024

const readBody = (request) =>
  new Promise((resolve, reject) => {
    const chunks = []
    let size = 0

    request.on('data', (chunk) => {
      size += chunk.length

      if (size > maxBodySizeBytes) {
        reject(new Error('Request body is too large.'))
        request.destroy()
        return
      }

      chunks.push(chunk)
    })

    request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    request.on('error', reject)
  })

const server = http.createServer(async (request, response) => {
  if (!['/access-log', '/api/access-log'].includes(request.url?.split('?')[0] ?? '')) {
    response.writeHead(404, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ error: 'Not found.' }))
    return
  }

  try {
    const body = request.method === 'OPTIONS' ? '' : await readBody(request)
    const result = await processAccessLogRequest({
      body,
      headers: request.headers,
      method: request.method,
    })

    response.writeHead(result.status, result.headers)
    response.end(result.body)
  } catch (error) {
    console.error('Access log proxy failed:', error)
    response.writeHead(500, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ error: 'Unable to process request.' }))
  }
})

server.listen(port, () => {
  console.info(`Access log proxy listening on http://localhost:${port}/access-log`)
})
