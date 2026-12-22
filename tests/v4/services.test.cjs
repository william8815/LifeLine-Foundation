const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

// 服務頁共用規格：章節 #a～#?、索引可跳轉、第一個 FAQ 預設展開、SEE ALSO、手機底部固定列
const SERVICES = [
  { route: '/service-emergency', sections: ['a', 'b', 'c', 'd', 'e'], faq: true },
  { route: '/service-fall-detection', sections: ['a', 'b', 'c'] },
  { route: '/service-tracking', sections: ['a', 'b', 'c'] },
]
const ALL = ['/service-emergency', '/service-fall-detection', '/service-tracking', '/service-home-care']

for (const { route, sections, faq } of SERVICES) {
  test(`${route} 章節、索引、SEE ALSO`, async () => {
    const { page, browser } = await openPage(server.url, route, { width: 1440, height: 900 })
    try {
      for (const id of sections) assert.equal(await page.locator(`main section#${id}`).count(), 1, `缺少 #${id}`)
      const index = page.locator(`main nav[aria-label="${t('zh-TW', 'common.v4.page_index')}"]`)
      await index.locator('a[href="#c"]').click()
      await page.waitForTimeout(400)
      const top = await page.locator('#c').evaluate((el) => el.getBoundingClientRect().top)
      assert.ok(top >= 0 && top < 400, `#c 未進入視窗（top=${top}）`)
      if (faq) assert.equal(await page.locator('main details').first().getAttribute('open'), '')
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

test('跌倒偵測：價格與三條補助比例', async () => {
  const { page, browser } = await openPage(server.url, '/service-fall-detection', { width: 1440 })
  try {
    const text = await page.locator('main section#c').innerText()
    assert.ok(text.includes('NT$') && text.includes('10,000'), '缺少價格')
    const widths = await page.locator('main section#c [data-testid="subsidy-bar"]').evaluateAll((bars) => bars.map((b) => b.style.width))
    assert.deepEqual(widths, ['100%', '75%', '50%'])
  } finally { await browser.close() }
})

test('老人協尋：價格、比較表 5 列', async () => {
  const { page, browser } = await openPage(server.url, '/service-tracking', { width: 1440 })
  try {
    assert.ok((await page.locator('main section#c').innerText()).includes('200'))
    assert.equal(await page.locator('main section#b table tbody tr').count(), 5)
  } finally { await browser.close() }
})

test('老人協尋：简体時主圖換成 _cn 版本', async () => {
  for (const [locale, hasCn] of [['zh-CN', true], ['zh-TW', false]]) {
    const { page, browser } = await openPage(server.url, '/service-tracking', { width: 1440, locale })
    try {
      const src = await page.getByTestId('service-hero-img').getAttribute('src')
      assert.equal(src.includes('_cn'), hasCn, `${locale} 主圖 ${src}`)
    } finally { await browser.close() }
  }
})
