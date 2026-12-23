const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const MAIN_ITEMS = ['services', 'risk_check', 'partners', 'news', 'about', 'donate']

test('桌機頁首：6 個主項目與 24H 專線', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 1440 })
  try {
    const header = page.locator('header').first()
    const text = await header.innerText()
    for (const k of MAIN_ITEMS) assert.ok(text.includes(t('zh-TW', 'nav.v4.' + k)), '缺少 ' + k)
    assert.equal(await header.locator('a[href="tel:0287585858"]').count() >= 1, true)
  } finally { await browser.close() }
})

test('鍵盤可展開與收起照護服務選單', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 1440 })
  try {
    const trigger = page.getByRole('button', { name: t('zh-TW', 'nav.v4.services') })
    await trigger.focus()
    await page.keyboard.press('Enter')
    const link = page.locator('header a[href="/service-fall-detection"]').first()
    assert.equal(await link.isVisible(), true, 'Enter 後子選單未顯示')
    await page.keyboard.press('Escape')
    assert.equal(await link.isVisible(), false, 'Esc 後子選單未收起')
  } finally { await browser.close() }
})

test('繁簡切換', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 1440 })
  try {
    await page.locator('header').getByRole('button', { name: '简', exact: true }).click()
    assert.equal(await page.evaluate(() => localStorage.getItem('locale')), 'zh-CN')
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-CN')
    assert.ok((await page.locator('header').first().innerText()).includes(t('zh-CN', 'nav.v4.services')))
    await page.locator('header').getByRole('button', { name: '繁', exact: true }).click()
    assert.ok((await page.locator('header').first().innerText()).includes(t('zh-TW', 'nav.v4.services')))
  } finally { await browser.close() }
})

test('頁尾地址與 Logo（繁、简）', async () => {
  for (const [locale, addr] of [['zh-TW', '552 號 15 樓'], ['zh-CN', '552 号 15 楼']]) {
    const { page, browser } = await openPage(server.url, '/', { width: 1440, locale })
    try {
      const footer = page.locator('footer').first()
      assert.ok((await footer.innerText()).includes(addr), locale + ' 頁尾地址錯誤')
      assert.equal(await footer.locator('img[alt="生命連線基金會"]').count(), 1)
    } finally { await browser.close() }
  }
})

test('手機選單換頁後自動關閉', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 390 })
  try {
    await page.getByRole('button', { name: t('zh-TW', 'common.v4.menu_open') }).click()
    const panel = page.locator('#v4-mobile-menu')
    assert.equal(await panel.isVisible(), true)
    await panel.locator('a[href="/news"]').click()
    await page.waitForURL('**/news')
    assert.equal(await panel.isVisible(), false)
    assert.equal(await page.evaluate(() => document.body.style.overflow), '')
  } finally { await browser.close() }
})
