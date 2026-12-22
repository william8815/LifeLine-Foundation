const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const zlib = require('node:zlib')
const { startServer, openPage } = require('./helpers.cjs')
const fixture = require('./fixtures/fb-posts.json')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

// 1×1 藍色 PNG，給假貼文圖片用
const PNG = (() => {
  const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } let x = 0xffffffff; for (const v of b) x = t[(x ^ v) & 255] ^ (x >>> 8); return (x ^ 0xffffffff) >>> 0 }
  const chunk = (type, data) => { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]) }
  const ihdr = Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0])
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(Buffer.from([0, 30, 64, 175]))), chunk('IEND', Buffer.alloc(0))])
})()

const withFixture = async (page) => {
  await page.route('**://fb-fixture.test/**', (r) => r.fulfill({ contentType: 'image/png', body: PNG }))
  await page.route(/graph\.facebook\.com\/211410289347262\/posts/, (r) => r.fulfill({ json: fixture }))
  await page.route(/graph\.facebook\.com\/v19\.0\/211410289347262_1001\?/, (r) => r.fulfill({ json: fixture.data[0] }))
}

test('消息列表：假資料三則都呈現，標題在 390 寬不溢出，影片貼文用縮圖', async () => {
  const { page, browser } = await openPage(server.url, '/news', { width: 390, setup: withFixture })
  try {
    await page.getByTestId('news-item').first().waitFor()
    assert.equal(await page.getByTestId('news-item').count(), 3)
    const titles = page.getByTestId('news-title')
    assert.equal(await titles.count(), 3)
    for (const h of await titles.all()) {
      const { sw, cw } = await h.evaluate((el) => ({ sw: el.scrollWidth, cw: el.clientWidth }))
      assert.ok(sw <= cw + 1, `標題溢出 ${sw} > ${cw}`)
    }
    const docW = await page.evaluate(() => document.documentElement.scrollWidth)
    assert.ok(docW <= 390, `頁面寬 ${docW}`)
    assert.ok(await page.locator('img[src*="video.png"]').count() >= 1, '影片貼文沒有縮圖')
  } finally { await browser.close() }
})

test('消息列表：抓取失敗顯示錯誤與粉絲專頁連結', async () => {
  const { page, browser } = await openPage(server.url, '/news', { width: 1440 })
  try {
    const err = page.getByTestId('news-error')
    await err.waitFor()
    assert.ok(await err.locator('a[href*="facebook.com"]').count() >= 1)
  } finally { await browser.close() }
})

test('消息內頁：標題、主圖、三個分享動作', async () => {
  const { page, browser } = await openPage(server.url, '/news-detail?id=211410289347262_1001', { width: 1440, setup: withFixture })
  try {
    await page.getByTestId('news-hero-img').waitFor()
    assert.match(await page.locator('h1').innerText(), /歲末關懷活動圓滿落幕/)
    assert.equal(await page.getByTestId('news-share').locator('button, a').count(), 3)
  } finally { await browser.close() }
})
