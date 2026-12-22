const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

test('首頁主標、四項服務、數據，且不抓 Facebook', async () => {
  const requests = []
  const { page, browser } = await openPage(server.url, '/', {
    width: 1440,
    setup: (p) => p.on('request', (r) => requests.push(r.url())),
  })
  try {
    const h1 = (await page.locator('h1').innerText()).replace(/\s/g, '')
    assert.equal(h1, t('zh-TW', 'home.v4.hero_title').replace(/\s/g, ''))
    for (const href of ['/service-emergency', '/service-fall-detection', '/service-tracking', '/service-home-care']) {
      assert.ok(await page.locator(`main a[href="${href}"]`).count() >= 1, '缺少連結 ' + href)
    }
    const text = await page.locator('main').innerText()
    for (const s of ['1.2M+', '500+', '1k+']) assert.ok(text.includes(s), '缺少數據 ' + s)
    assert.equal(requests.some((u) => u.includes('graph.facebook.com')), false, '首頁不應抓 Facebook')
  } finally { await browser.close() }
})
