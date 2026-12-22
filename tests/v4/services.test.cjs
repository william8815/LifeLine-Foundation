const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

// 服務頁共用規格：章節 #a～#?、索引可跳轉、第一個 FAQ 預設展開、SEE ALSO、手機底部固定列
const SERVICES = [
  { route: '/service-emergency', sections: ['a', 'b', 'c', 'd', 'e'] },
]
const ALL = ['/service-emergency', '/service-fall-detection', '/service-tracking', '/service-home-care']

for (const { route, sections } of SERVICES) {
  test(`${route} 章節、索引、FAQ、SEE ALSO`, async () => {
    const { page, browser } = await openPage(server.url, route, { width: 1440, height: 900 })
    try {
      for (const id of sections) assert.equal(await page.locator(`main section#${id}`).count(), 1, `缺少 #${id}`)
      const index = page.locator(`main nav[aria-label="${t('zh-TW', 'common.v4.page_index')}"]`)
      await index.locator('a[href="#c"]').click()
      await page.waitForTimeout(400)
      const top = await page.locator('#c').evaluate((el) => el.getBoundingClientRect().top)
      assert.ok(top >= 0 && top < 400, `#c 未進入視窗（top=${top}）`)
      const firstFaq = page.locator('main details').first()
      assert.equal(await firstFaq.getAttribute('open'), '')
      const seeAlso = page.locator(`main section[aria-label="${t('zh-TW', 'common.v4.see_also')}"] a`)
      const hrefs = (await seeAlso.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).sort()
      assert.deepEqual(hrefs, ALL.filter((r) => r !== route).sort())
    } finally { await browser.close() }
  })

  test(`${route} 手機底部固定列`, async () => {
    const { page, browser } = await openPage(server.url, route, { width: 390 })
    try {
      const bar = page.getByTestId('v4-mobile-bar')
      assert.equal(await bar.evaluate((el) => getComputedStyle(el).position), 'sticky')
      assert.equal(await bar.locator('a[href="tel:0287585858"]').count(), 1)
      assert.equal(await bar.locator('a[href="/service-risk-check"]').count(), 1)
    } finally { await browser.close() }
  })
}
