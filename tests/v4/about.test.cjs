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
