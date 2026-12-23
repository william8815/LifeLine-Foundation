// v4 冒煙測試共用工具：靜態伺服器、開頁、語系讀取
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')

const ROOT = path.resolve(__dirname, '../..')
const DIST = path.join(ROOT, 'dist')
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.mp4': 'video/mp4' }

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0])
  const candidates = clean === '/' ? ['index.html'] : [clean.slice(1), clean.slice(1) + '.html', path.join(clean.slice(1), 'index.html')]
  for (const c of candidates) {
    const f = path.join(DIST, c)
    if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) return f
  }
  return path.join(DIST, 'index.html')
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const file = resolveFile(req.url)
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' })
      fs.createReadStream(file).pipe(res)
    })
    server.unref()
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      resolve({ url: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.close(r)) })
    })
  })
}

const BLOCKED = ['graph.facebook.com', 'www.google.com', 'fonts.googleapis.com', 'fonts.gstatic.com']

async function openPage(base, route, { width = 1440, locale = 'zh-TW', height = 900, setup, reducedMotion = 'no-preference' } = {}) {
  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion })
  await context.addInitScript((loc) => {
    if (loc === null) window.localStorage.removeItem('locale')
    else window.localStorage.setItem('locale', loc)
  }, locale)
  const page = await context.newPage()
  const consoleErrors = []
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
  page.on('pageerror', (e) => consoleErrors.push(String(e)))
  // 先封鎖外部主機，再跑 setup：Playwright 後註冊的 route 先處理，setup 的假資料才能蓋過封鎖
  for (const host of BLOCKED) {
    await page.route(`**://${host}/**`, (r) => r.abort())
  }
  if (setup) await setup(page)
  await page.goto(base + route, { waitUntil: 'networkidle' })
  return { page, browser, consoleErrors }
}

function flatKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? flatKeys(v, prefix + k + '.') : [prefix + k])
}

const cache = {}
function loadLocale(code) {
  if (!cache[code]) cache[code] = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/locales', code + '.json'), 'utf8'))
  return cache[code]
}

function t(code, key) {
  return key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), loadLocale(code))
}

function distHtml(route) {
  const file = route === '/' ? 'index.html' : route.slice(1) + '.html'
  return fs.readFileSync(path.join(DIST, file), 'utf8')
}

module.exports = { ROOT, DIST, startServer, openPage, flatKeys, loadLocale, t, distHtml }
