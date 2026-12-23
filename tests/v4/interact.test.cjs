// 三種寬度（手機 390／平板 820／電腦 1440）都要能正常操作：
// Playwright 只會點「沒被其他東西蓋住」的元素，被 sticky 列或提示擋住會直接失敗
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const OPTS = { timeout: 4000 }

for (const width of [390, 820, 1440]) {
  test(`操作 ${width}：首頁服務連結 → 跌倒偵測頁`, async () => {
    const { page, browser } = await openPage(server.url, '/', { width })
    try {
      await page.locator('#services a[href="/service-fall-detection"]').click(OPTS)
      await page.waitForURL('**/service-fall-detection', OPTS)
      await page.waitForTimeout(500)
      assert.match(await page.locator('h1').innerText(), /跌倒/)
    } finally { await browser.close() }
  })

  test(`操作 ${width}：章節列跳到 C 段並標示，常見問題可展開`, async () => {
    const { page, browser } = await openPage(server.url, '/service-emergency', { width })
    try {
      const nav = page.getByRole('navigation', { name: '本頁章節' })
      await nav.locator('a[href="#c"]').click(OPTS)
      await page.waitForTimeout(900)
      const top = await page.locator('#c').evaluate((el) => el.getBoundingClientRect().top)
      assert.ok(top > 60 && top < 220, `C 段頂端在 ${top}px`)
      assert.equal(await nav.locator('a[href="#c"]').getAttribute('aria-current'), 'location')
      const second = page.locator('details.v4-faq').nth(1)
      await second.locator('summary').click(OPTS)
      assert.equal(await second.evaluate((d) => d.open), true)
    } finally { await browser.close() }
  })

  test(`操作 ${width}：關於我們分頁列切換頁面`, async () => {
    const { page, browser } = await openPage(server.url, '/about-origin', { width })
    try {
      await page.getByRole('navigation', { name: '關於我們' }).locator('a[href="/links"]').click(OPTS)
      await page.waitForURL('**/links', OPTS)
      await page.waitForTimeout(500)
      assert.equal(await page.locator('[data-testid="partner-links"] a').count(), 6)
    } finally { await browser.close() }
  })

  test(`操作 ${width}：捐款切換到 ATM，複製鈕可按`, async () => {
    const { page, browser } = await openPage(server.url, '/donate', { width })
    try {
      await page.getByRole('tab', { name: t('zh-TW', 'donate.methods.atm.title') }).click(OPTS)
      assert.ok(await page.getByText('0001990-0367989', { exact: true }).isVisible())
      await page.locator('#dn-panel button').first().click(OPTS)
    } finally { await browser.close() }
  })

  test(`操作 ${width}：獨居檢測點「是」進到第 2 題，「上一題」可回去`, async () => {
    const { page, browser } = await openPage(server.url, '/service-risk-check', { width })
    try {
      await page.getByRole('group', { name: t('zh-TW', 'service_risk_check.v4.answer_group') }).getByRole('button').first().click(OPTS)
      await page.getByText('Q 02 / 09').waitFor(OPTS)
      await page.getByRole('button', { name: t('zh-TW', 'service_risk_check.v4.prev') }).click(OPTS)
      await page.getByText('Q 01 / 09').waitFor(OPTS)
    } finally { await browser.close() }
  })

  test(`操作 ${width}：延伸閱讀卡片可點到其他服務頁`, async () => {
    const { page, browser } = await openPage(server.url, '/service-tracking', { width })
    try {
      await page.locator('section[aria-label="延伸閱讀"] a[href="/service-home-care"]').click(OPTS)
      await page.waitForURL('**/service-home-care', OPTS)
    } finally { await browser.close() }
  })
}
