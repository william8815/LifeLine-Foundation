// 第二輪：可點提示、手機步驟縮圖、轉場動畫（首頁＋緊急救援）
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, distHtml } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const BEIGE = 'rgb(255, 220, 140)'

// ---------- 動畫 ----------

test('動畫：預渲染 HTML 不含隱藏狀態，且統計數字就是最終值（沒有 JS 也看得到）', () => {
  const html = distHtml('/')
  assert.ok(!/\bv4-rv\b/.test(html), '預渲染 HTML 不應有 v4-rv')
  for (const v of ['1.2M+', '500+', '1k+']) assert.ok(html.includes(v), v)
})

test('動畫：畫面外的區塊先隱藏，捲到後淡入', async () => {
  const { page, browser } = await openPage(server.url, '/')
  try {
    const target = page.locator('#services [data-reveal]').first()
    assert.equal(await target.evaluate((el) => el.classList.contains('v4-rv') && !el.classList.contains('v4-in')), true)
    await target.scrollIntoViewIfNeeded()
    await page.waitForFunction((el) => el.classList.contains('v4-in'), await target.elementHandle(), { timeout: 3000 })
    await page.waitForTimeout(900)
    assert.equal(await target.evaluate((el) => getComputedStyle(el).opacity), '1')
  } finally { await browser.close() }
})

test('動畫：主視覺（載入時就在畫面內）不會被藏起來', async () => {
  const { page, browser } = await openPage(server.url, '/')
  try {
    const n = await page.locator('h1 .v4-rv, h1.v4-rv').count()
    assert.equal(n, 0)
  } finally { await browser.close() }
})

test('動畫：統計數字進入畫面後跑到最終值，螢幕報讀只讀最終值', async () => {
  const { page, browser } = await openPage(server.url, '/')
  try {
    const nums = page.locator('[data-testid="count-up"]')
    assert.equal(await nums.count(), 4)
    await nums.first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(1800)
    const shown = await nums.evaluateAll((els) => els.map((e) => e.querySelector('[aria-hidden="true"]').textContent.trim()))
    assert.deepEqual(shown, ['1.2M+', '500+', '20', '1k+'])
    const sr = await nums.evaluateAll((els) => els.map((e) => e.querySelector('.sr-only').textContent.trim()))
    assert.deepEqual(sr, ['1.2M+', '500+', '20', '1k+'])
  } finally { await browser.close() }
})

test('動畫：系統「減少動態效果」時不隱藏任何內容、數字直接是最終值', async () => {
  const { page, browser } = await openPage(server.url, '/', { reducedMotion: 'reduce' })
  try {
    await page.mouse.wheel(0, 3000)
    await page.waitForTimeout(200)
    assert.equal(await page.locator('.v4-rv').count(), 0)
    const shown = await page.locator('[data-testid="count-up"] [aria-hidden="true"]').evaluateAll((els) => els.map((e) => e.textContent.trim()))
    assert.deepEqual(shown, ['1.2M+', '500+', '20', '1k+'])
  } finally { await browser.close() }
})

test('動畫：站內換頁有淡入淡出，換完頁面正常', async () => {
  const { page, browser, consoleErrors } = await openPage(server.url, '/')
  try {
    // 記錄換頁期間出現過的轉場 class
    await page.evaluate(() => {
      window.__seen = new Set()
      new MutationObserver((ms) => ms.forEach((m) => m.target.classList && m.target.classList.forEach((c) => c.startsWith('v4-route-') && window.__seen.add(c))))
        .observe(document.querySelector('main'), { subtree: true, attributes: true, attributeFilter: ['class'], childList: true })
    })
    await page.locator('main a[href="/service-emergency"]').first().click()
    await page.waitForURL('**/service-emergency')
    await page.waitForTimeout(600)
    assert.match(await page.locator('h1').innerText(), /緊急/)
    assert.equal(await page.evaluate(() => window.scrollY), 0)
    const seen = await page.evaluate(() => [...window.__seen])
    assert.ok(seen.includes('v4-route-leave-active') && seen.includes('v4-route-enter-active'), seen.join(','))
    // 測試封鎖了外部字型，那些載入失敗不算
    assert.deepEqual(consoleErrors.filter((e) => !e.includes('net::ERR_FAILED')), [])
  } finally { await browser.close() }
})

// ---------- 可點提示 ----------

test('可點：延伸閱讀每一項都有箭頭方塊，移上去變米黃底', async () => {
  const { page, browser } = await openPage(server.url, '/service-emergency')
  try {
    const cards = page.locator('section[aria-label="延伸閱讀"] a')
    assert.equal(await cards.count(), 3)
    for (let i = 0; i < 3; i++) assert.ok(await cards.nth(i).locator('[data-v4-go]').isVisible(), `第 ${i + 1} 項沒有箭頭方塊`)
    const first = cards.first()
    await first.scrollIntoViewIfNeeded()
    await first.hover()
    await page.waitForTimeout(300)
    assert.equal(await first.evaluate((el) => getComputedStyle(el).backgroundColor), BEIGE)
  } finally { await browser.close() }
})

test('可點：首頁四項服務的「了解更多」都是箭頭方塊連結', async () => {
  const { page, browser } = await openPage(server.url, '/')
  try {
    const links = page.locator('#services a[href^="/service-"]')
    assert.equal(await links.count(), 4)
    for (let i = 0; i < 4; i++) assert.equal(await links.nth(i).locator('[data-v4-go]').count(), 1)
  } finally { await browser.close() }
})

test('可點：章節列標出目前所在章節', async () => {
  const { page, browser } = await openPage(server.url, '/service-emergency')
  try {
    await page.locator('#c').scrollIntoViewIfNeeded()
    await page.evaluate(() => window.scrollBy(0, 200))
    await page.waitForTimeout(500)
    const nav = page.getByRole('navigation', { name: '本頁章節' })
    assert.equal(await nav.locator('a[href="#c"]').getAttribute('aria-current'), 'location')
    assert.equal(await nav.locator('a[aria-current="location"]').count(), 1)
  } finally { await browser.close() }
})

test('可點：手機章節列可橫向捲動時有「滑動」提示，捲到底就消失', async () => {
  const { page, browser } = await openPage(server.url, '/service-emergency', { width: 390 })
  try {
    const more = page.locator('[data-testid="index-more"]')
    assert.ok(await more.isVisible())
    await page.getByRole('navigation', { name: '本頁章節' }).locator('[data-index-scroll]').evaluate((el) => el.scrollTo({ left: el.scrollWidth }))
    await page.waitForTimeout(300)
    assert.equal(await more.isVisible(), false)
  } finally { await browser.close() }
})

test('可點：常見問題的展開鈕至少 36px，且整列移上去變米黃', async () => {
  const { page, browser } = await openPage(server.url, '/service-emergency')
  try {
    const sum = page.locator('details.v4-faq summary').nth(1)
    await sum.scrollIntoViewIfNeeded()
    const box = await sum.locator('.v4-pm').boundingBox()
    assert.ok(box.width >= 36 && box.height >= 36, `${box.width}x${box.height}`)
    await sum.hover()
    await page.waitForTimeout(300)
    assert.equal(await sum.evaluate((el) => getComputedStyle(el).backgroundColor), BEIGE)
  } finally { await browser.close() }
})

// ---------- 手機步驟縮圖 ----------

test('手機：緊急救援步驟照片改為文字右側的小縮圖；桌機維持大圖', async () => {
  for (const [width, check] of [[390, (img, title) => img.width <= 120 && img.x > title.x + title.width - 1], [1440, (img) => img.width >= 180]]) {
    const { page, browser } = await openPage(server.url, '/service-emergency', { width })
    try {
      const li = page.locator('#b li').first()
      await li.scrollIntoViewIfNeeded()
      const img = await li.locator('[data-testid="step-img"]').boundingBox()
      const title = await li.locator('b').boundingBox()
      assert.ok(check(img, title), `${width}: img ${JSON.stringify(img)} title ${JSON.stringify(title)}`)
    } finally { await browser.close() }
  }
})
