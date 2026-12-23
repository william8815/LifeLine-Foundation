// 所有「前往 Facebook 粉絲專頁」連結統一用 profile.php 網址（個別貼文的原文連結除外）
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage } = require('./helpers.cjs')

const FB = 'https://www.facebook.com/profile.php?id=100070009235861&locale=zh_TW'
let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

for (const route of ['/', '/news', '/news-detail']) {
  test(`Facebook 連結 ${route}：粉絲專頁連結都是 profile.php 那個`, async () => {
    const { page, browser } = await openPage(server.url, route, { width: 1440 })
    try {
      await page.waitForTimeout(800)
      const hrefs = await page.locator('a[href*="facebook.com"]').evaluateAll((as) => as.map((a) => a.href).filter((h) => !/\/posts\/|\/videos\/|\/photos\//.test(h)))
      assert.ok(hrefs.length >= 1, '頁面上找不到 Facebook 連結')
      assert.deepEqual([...new Set(hrefs)], [FB])
    } finally { await browser.close() }
  })
}
