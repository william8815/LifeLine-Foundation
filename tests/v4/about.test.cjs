const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const PAGES = [['/about-origin', 'nav.v4.about_origin'], ['/about-org', 'nav.v4.about_org'], ['/about-history', 'nav.v4.about_history']]

for (const [route, key] of PAGES) {
  test(`${route}：頂端關於我們導覽，當前項藍底`, async () => {
    const { page, browser } = await openPage(server.url, route)
    try {
      const nav = page.getByRole('navigation', { name: t('zh-TW', 'nav.v4.about') })
      const cur = nav.locator('[aria-current="page"]')
      assert.equal(await cur.count(), 1)
      assert.match(await cur.innerText(), new RegExp(t('zh-TW', key)))
      assert.equal(await cur.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(30, 64, 175)')
    } finally { await browser.close() }
  })
}

test('歷史沿革：時間軸 9 項', async () => {
  const { page, browser } = await openPage(server.url, '/about-history')
  try {
    assert.equal(await page.getByTestId('timeline').locator('li').count(), 9)
  } finally { await browser.close() }
})

test('組織介紹：救援網絡圖 6 個節點都在', async () => {
  const { page, browser } = await openPage(server.url, '/about-org')
  try {
    const net = page.getByTestId('rescue-network')
    for (const n of ['親人', '鄰居', '朋友', '社區', '救護單位', '醫療機構']) {
      assert.equal(await net.getByText(n, { exact: true }).count(), 1, `缺節點 ${n}`)
    }
  } finally { await browser.close() }
})

test('聯絡我們：Google 地圖、電話、信箱', async () => {
  const { page, browser } = await openPage(server.url, '/contact')
  try {
    const map = page.locator('iframe[src*="google.com/maps"]')
    assert.equal(await map.count(), 1)
    assert.ok(await map.getAttribute('title'), '地圖 iframe 沒有 title')
    assert.equal(await map.getAttribute('loading'), 'lazy')
    assert.ok(await page.locator('main a[href="tel:0287585858"], .v4-page a[href="tel:0287585858"]').count() >= 1)
    assert.ok(await page.locator('.v4-page a[href="mailto:foundation@lifeline.net.tw"]').count() >= 1)
    const cur = page.getByRole('navigation', { name: t('zh-TW', 'nav.v4.about') }).locator('[aria-current="page"]')
    assert.match(await cur.innerText(), new RegExp(t('zh-TW', 'nav.v4.contact')))
  } finally { await browser.close() }
})

test('友站連結：6 個外連，新分頁且 rel 含 noopener', async () => {
  const { page, browser } = await openPage(server.url, '/links')
  try {
    const links = page.getByTestId('partner-links').locator('a[target="_blank"]')
    assert.equal(await links.count(), 6)
    for (const a of await links.all()) assert.match((await a.getAttribute('rel')) || '', /noopener/)
  } finally { await browser.close() }
})
