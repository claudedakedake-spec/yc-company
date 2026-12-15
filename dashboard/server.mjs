import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readFile, realpath, rename, unlink, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { approvalParts, files, state } from './lib/state.mjs'

const entry = fileURLToPath(import.meta.url)
const rootDir = path.resolve(path.dirname(entry), '..')
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
}

async function decide(root, id, req) {
  if (!id || /[\\/:\0]/.test(id) || /^(\.{1,2}|readme)$/i.test(id)) return 400
  let data = ''
  req.setEncoding('utf8')
  for await (const chunk of req) {
    data += chunk
    if (data.length > 16384) return 413
  }
  const { decision, note = '' } = JSON.parse(data) ?? {}
  if (!['승인', '반려', '보류'].includes(decision) || typeof note !== 'string' ||
      /[\r\n\0\u2028\u2029]/.test(note)) return 400

  const dir = path.join(root, 'approvals')
  const name = id + '.md'
  if (!(await files(dir)).includes(name)) return 404
  const file = path.join(dir, name)
  const bytes = await readFile(file)
  const md = bytes.toString('utf8')
  if (!Buffer.from(md).equals(bytes)) return 422
  let parts
  try { parts = approvalParts(md) } catch { return 422 }
  const { prefix, header, suffix } = parts
  if (header.match(/^상태:/gm)?.length !== 1 || header.match(/^결정:/gm)?.length !== 1) return 422
  const updated = header.replace(/^상태:[^\r\n]*/m, () => '상태: ' + decision)
    .replace(/^결정:[^\r\n]*/m, () => '결정: ' + note)
  const temp = file + '.' + randomUUID()
  try {
    await writeFile(temp, prefix + updated + suffix, { flag: 'wx' })
    await rename(temp, file)
  } finally {
    await unlink(temp).catch(() => {})
  }
  return 200
}

export function createServer(root = rootDir) {
  return http.createServer(async (req, res) => {
    function json(status, value = { ok: status === 200 }) {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(value))
    }
    try {
      const hosts = ['127.0.0.1', 'localhost'].map(host => host + ':' + req.socket.localPort)
      if (!hosts.includes(req.headers.host) ||
          (req.headers.origin && req.headers.origin !== 'http://' + req.headers.host)) return json(403)
      const route = decodeURIComponent(req.url.split('?')[0])
      if (req.method === 'POST' && route.startsWith('/api/approvals/')) {
        if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] ?? '')) return json(415)
        return json(await decide(root, route.slice('/api/approvals/'.length), req))
      }
      if (req.method !== 'GET') return json(405)
      if (route === '/api/state') return json(200, await state(root))
      if (/[\\:\0]/.test(route) || route.split('/').includes('..')) return json(400)
      const dir = path.join(root, 'dashboard', 'public')
      const file = await realpath(path.join(dir, route === '/' ? 'index.html' : route))
      const relative = path.relative(await realpath(dir), file)
      if (relative.startsWith('..') || path.isAbsolute(relative)) return json(403)
      const body = await readFile(file)
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
      res.end(body)
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof URIError) return json(400)
      json(['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code) ? 404 : 500)
    }
  })
}

if (process.argv[1] && path.resolve(process.argv[1]) === entry) {
  createServer().listen(Number(process.env.PORT ?? 4777), '127.0.0.1')
}
