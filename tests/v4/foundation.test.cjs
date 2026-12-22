const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { ROOT, DIST, startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

test('預設語言為繁體', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 1440, locale: null })
  try {
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-TW')
    assert.ok((await page.evaluate(() => document.body.innerText)).includes(t('zh-TW', 'nav.news')))
  } finally { await browser.close() }
})

test('後台路由已移除', () => {
  assert.equal(fs.existsSync(path.join(DIST, 'admin-login.html')), false)
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'src/router/routes.js'), 'utf8'), /admin/i)
})

test('v4 字型已宣告', () => {
  const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
  for (const f of ['family=JetBrains+Mono', 'Noto+Serif+TC', 'Noto+Serif+SC', 'Noto+Sans+TC', 'Noto+Sans+SC']) {
    assert.ok(html.includes(f), '缺少字型 ' + f)
  }
})
