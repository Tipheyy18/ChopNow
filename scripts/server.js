import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { meals } from '../src/data/meals.js'
import { restaurants } from '../src/data/restaurants.js'

const port = Number(process.env.PORT) || 3001
const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url))
const indexPath = resolve(distDirectory, 'index.html')
const collections = new Map([
  ['/api/meals', meals],
  ['/api/restaurants', restaurants],
])
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
])

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(body))
}

async function readStaticFile(pathname, acceptHeader) {
  let decodedPath

  try {
    decodedPath = decodeURIComponent(pathname)
  } catch {
    return { statusCode: 400, body: 'Bad request' }
  }

  const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.slice(1)
  const filePath = resolve(distDirectory, relativePath)
  const pathFromDist = relative(distDirectory, filePath)

  if (
    pathFromDist === '..' ||
    pathFromDist.startsWith(`..${sep}`) ||
    isAbsolute(pathFromDist)
  ) {
    return { statusCode: 403, body: 'Forbidden' }
  }

  try {
    return { body: await readFile(filePath), filePath, statusCode: 200 }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }

    const isClientRoute =
      acceptHeader?.includes('text/html') &&
      !decodedPath.startsWith('/assets/') &&
      !extname(decodedPath)

    if (isClientRoute) {
      return { body: await readFile(indexPath), filePath: indexPath, statusCode: 200 }
    }

    return { statusCode: 404, body: 'Not found' }
  }
}

async function handleRequest(request, response) {
  const requestUrl = new URL(request.url ?? '/', 'http://localhost')
  const { pathname } = requestUrl

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    if (request.method !== 'GET') {
      sendJson(response, 405, { error: 'Method not allowed' })
      return
    }

    if (pathname === '/api/health') {
      sendJson(response, 200, { status: 'ok' })
      return
    }

    const collection = collections.get(pathname)

    if (collection) {
      sendJson(response, 200, collection)
      return
    }

    sendJson(response, 404, { error: 'Not found' })
    return
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' })
    response.end('Method not allowed')
    return
  }

  const file = await readStaticFile(pathname, request.headers.accept)

  if (file.statusCode !== 200) {
    response.writeHead(file.statusCode, {
      'Content-Type': 'text/plain; charset=utf-8',
    })
    response.end(file.body)
    return
  }

  const isHashedAsset = pathname.startsWith('/assets/')
  response.writeHead(200, {
    'Cache-Control': isHashedAsset
      ? 'public, max-age=31536000, immutable'
      : 'no-cache',
    'Content-Length': file.body.length,
    'Content-Type':
      contentTypes.get(extname(file.filePath)) ?? 'application/octet-stream',
  })
  response.end(request.method === 'HEAD' ? undefined : file.body)
}

const server = createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    console.error('Unable to handle request.', error)

    if (!response.headersSent) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    }

    response.end('Internal server error')
  })
})

server.listen(port, '0.0.0.0', () => {
  console.log(`ChopNow is listening on port ${port}`)
})
