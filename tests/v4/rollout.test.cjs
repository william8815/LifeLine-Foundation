// 第二輪推到其他 12 頁：動畫掛上、可點提示、手機圖片排版
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const BEIGE = 'rgb(255, 220, 140)'
const PAGES = ['/service-fall-detection', '/service-tracking', '/service-home-care', '/service-risk-check', '/about-origin', '/about-org',
  '/about-history', '/contact', '/links', '/donate', '/news', '/news-detail']
const LINE_REVEAL = PAGES.filter((r) => !['/service-risk-check', '/news-detail'].includes(r))

test('推廣：12 頁背景直線會畫出，標題逐行揭露（檢測頁與消息內頁除外）', async () => {
  const missing = []
  for (const r of PAGES) {
    const { page, browser } = await openPage(server.url, r)
    try {
      if (!(await page.locator('.v4-guide').count())) missing.push(`${r} 沒有直線動畫`)
      if (LINE_REVEAL.includes(r) && !(await page.locator('h1 .v4-line').count())) missing.push(`${r} 標題沒有逐行揭露`)
    } finally { await browser.close() }
  }
  assert.deepEqual(missing, [])
})

test('推廣：內容區塊捲動淡入（有長內容的頁面）', async () => {
  for (const r of ['/service-fall-detection', '/service-tracking', '/service-home-care', '/about-origin', '/about-org', '/about-history', '/contact', '/links', '/donate']) {
    const { page, browser } = await openPage(server.url, r)
    try { assert.ok(await page.locator('[data-reveal]').count() > 0, r) } finally { await browser.close() }
  }
})

test('推廣：統計數字跳動（組織 2 個、家醫 3 個；年份與 24/7 不跳）', async () => {
  for (const [r, n] of [['/about-org', 2], ['/service-home-care', 3]]) {
    const { page, browser } = await openPage(server.url, r)
    try { assert.equal(await page.locator('[data-testid="count-up"]').count(), n, r) } finally { await browser.close() }
  }
})

test('可點：手機「關於我們」分頁列有滑動提示，目前頁面在可見範圍內', async () => {
  const { page, browser } = await openPage(server.url, '/about-origin', { width: 390 })
  try { assert.ok(await page.locator('[data-testid="about-more"]').isVisible()) } finally { await browser.close() }
  const b = await openPage(server.url, '/links', { width: 390 })
  try {
    const nav = b.page.getByRole('navigation', { name: '關於我們' })
    const cur = await nav.locator('[aria-current="page"]').boundingBox()
    assert.ok(cur.x >= 0 && cur.x + cur.width <= 390, JSON.stringify(cur))
  } finally { await b.browser.close() }
})

test('可點：捐款方式有操作提示，每個分頁在電腦寬度也有外框', async () => {
  const { page, browser } = await openPage(server.url, '/donate')
  try {
    assert.ok(await page.locator('[data-testid="tabs-hint"]').isVisible())
    const widths = await page.getByRole('tab').evaluateAll((els) => els.map((e) => getComputedStyle(e).borderTopWidth))
    assert.deepEqual(widths, ['1px', '1px', '1px', '1px'])
  } finally { await browser.close() }
})

test('可點：獨居檢測「是／否」在手機也有箭頭方塊與操作提示', async () => {
  const { page, browser } = await openPage(server.url, '/service-risk-check', { width: 390 })
  try {
    const go = page.getByRole('group', { name: t('zh-TW', 'service_risk_check.v4.answer_group') }).locator('[data-v4-go]')
    assert.equal(await go.count(), 2)
    assert.ok(await go.first().isVisible())
    assert.ok(await page.locator('[data-testid="answer-hint"]').isVisible())
  } finally { await browser.close() }
})

test('可點：友站每列有箭頭方塊，整列移上去變米黃', async () => {
  const { page, browser } = await openPage(server.url, '/links')
  try {
    const rows = page.locator('[data-testid="partner-links"] a')
    assert.equal(await rows.locator('[data-v4-go]').count(), await rows.count())
    await rows.first().hover()
    await page.waitForTimeout(300)
    assert.equal(await rows.first().evaluate((el) => getComputedStyle(el).backgroundColor), BEIGE)
  } finally { await browser.close() }
})

test('手機：老人協尋 App 截圖可左右滑動、每張夠大看得清', async () => {
  const { page, browser } = await openPage(server.url, '/service-tracking', { width: 390 })
  try {
    const list = page.locator('[data-testid="app-shot"]').first().locator('xpath=ancestor::ul[1]')
    const { sw, cw } = await list.evaluate((el) => ({ sw: el.scrollWidth, cw: el.clientWidth }))
    assert.ok(sw > cw, `${sw} <= ${cw}`)
    const box = await page.locator('[data-testid="app-shot"]').first().boundingBox()
    assert.ok(box.width >= 240, String(box.width))
  } finally { await browser.close() }
})

test('手機：組織介紹兩張照片並排', async () => {
  const { page, browser } = await openPage(server.url, '/about-org', { width: 390 })
  try {
    const [a, b] = await page.locator('[data-testid="org-photo"]').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top))
    assert.ok(Math.abs(a - b) < 2, `${a} vs ${b}`)
  } finally { await browser.close() }
})

test('手機：家醫三張圖（兩張示意圖＋服務範圍地圖）可點開大圖（另開新分頁）', async () => {
  const { page, browser } = await openPage(server.url, '/service-home-care', { width: 390 })
  try {
    const links = page.locator('[data-testid="zoom-link"]')
    assert.equal(await links.count(), 3)
    for (let i = 0; i < 3; i++) {
      assert.equal(await links.nth(i).getAttribute('target'), '_blank')
      assert.match(await links.nth(i).getAttribute('href'), /\.(png|jpe?g|webp)$/)
    }
  } finally { await browser.close() }
})

test('版面：電腦寬度友站每列「名稱／說明／網域／箭頭」排在同一列', async () => {
  const { page, browser } = await openPage(server.url, '/links')
  try {
    const tops = await page.locator('[data-testid="partner-links"] a').first().evaluate((a) => [...a.children].map((c) => Math.round(c.getBoundingClientRect().top)))
    assert.ok(Math.max(...tops) - Math.min(...tops) < 24, JSON.stringify(tops))
  } finally { await browser.close() }
})

test('動畫：14 頁從上捲到底，每個淡入區塊最後都有出現（不會有區塊一直隱形）', async () => {
  const { ALL_ROUTES } = require('./routes.cjs')
  const stuck = []
  for (const width of [390, 1440]) {
    for (const r of ALL_ROUTES) {
      const { page, browser } = await openPage(server.url, r, { width })
      try {
        const h = await page.evaluate(() => document.documentElement.scrollHeight)
        for (let y = 0; y <= h; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60) }
        await page.waitForTimeout(900)
        const n = await page.evaluate(() => document.querySelectorAll('.v4-rv:not(.v4-in)').length)
        if (n) stuck.push(`${width} ${r}: ${n}`)
        const op = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length)
        if (op) stuck.push(`${width} ${r}: opacity ${op}`)
      } finally { await browser.close() }
    }
  }
  assert.deepEqual(stuck, [])
})
