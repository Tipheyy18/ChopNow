import { createServer } from 'node:http'
import { meals } from '../src/data/meals.js'
import { restaurants } from '../src/data/restaurants.js'

const port = 3001
const collections = new Map([
  ['/api/meals', meals],
  ['/api/restaurants', restaurants],
])

const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname

  response.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' })
    response.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  const collection = collections.get(pathname)

  if (collection) {
    response.writeHead(200, { 'Cache-Control': 'no-store' })
    response.end(JSON.stringify(collection))
    return
  }

  response.writeHead(404)
  response.end(JSON.stringify({ error: 'Not found' }))
})

server.listen(port, '127.0.0.1', () => {
  console.log(`ChopNow mock API listening on http://127.0.0.1:${port}`)
})
