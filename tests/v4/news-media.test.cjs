// 最新消息遇到各種貼文（直式／橫式／正方形／全景／影片／純文字）時的圖片排版
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const zlib = require('node:zlib')
const { startServer, openPage } = require('./helpers.cjs')
const posts = require('./fixtures/fb-posts-mixed.json')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

// 依網址檔名給不同比例的純色 PNG（portrait 800×1200、pano 2000×600…），排版才看得出差異
const SIZES = { portrait: [80, 120], landscape: [120, 80], square: [100, 100], pano: [200, 60], tall: [60, 140], wide: [160, 90], video: [128, 72] }
function png(w, h) {
  const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } let x = 0xffffffff; for (const v of b) x = t[(x ^ v) & 255] ^ (x >>> 8); return (x ^ 0xffffffff) >>> 0 }
  const chunk = (type, data) => { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]) }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, 120)])
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(row)))), chunk('IEND', Buffer.alloc(0))])
}
const setup = async (page) => {
  await page.route('**://fb-fixture.test/**', (r) => {
    const name = r.request().url().split('/').pop().replace(/\.\w+$/, '')
    const [w, h] = SIZES[name] || [100, 100]
    r.fulfill({ contentType: 'image/png', body: png(w, h) })
  })
  await page.route(/graph\.facebook\.com\/211410289347262\/posts/, (r) => r.fulfill({ json: posts }))
  await page.route(/graph\.facebook\.com\/v19\.0\/211410289347262_1001\?/, (r) => r.fulfill({ json: posts.data[0] }))
}

for (const width of [375, 768, 1440]) {
  test(`消息列表 ${width}：純文字貼文用文字卡（有內文摘要），不出現空白交叉框`, async () => {
    const { page, browser } = await openPage(server.url, '/news', { width, setup })
    try {
      await page.getByTestId('news-item').first().waitFor()
      const item = page.getByTestId('news-item').filter({ hasText: '沒有圖片的純文字公告' })
      const card = item.getByTestId('text-cover')
      assert.equal(await card.count(), 1)
      assert.match(await card.innerText(), /春節期間/)
      assert.equal(await page.locator('main [data-testid="news-item"] svg line').count(), 0, '還有交叉線佔位框')
    } finally { await browser.close() }
  })
}

test('消息內頁：封面照不會在相簿再出現一次（5 張照片 → 相簿 4 張）', async () => {
  const { page, browser } = await openPage(server.url, '/news-detail?id=211410289347262_1001', { width: 390, setup })
  try {
    const gallery = page.getByRole('region', { name: '相簿' })
    await gallery.waitFor()
    const srcs = await gallery.locator('img').evaluateAll((els) => els.map((e) => e.getAttribute('src')))
    assert.equal(srcs.length, 4)
    assert.ok(!srcs.some((s) => /portrait/.test(s)), srcs.join(', '))
  } finally { await browser.close() }
})

for (const width of [375, 390, 768, 820]) {
  test(`消息圖片 ${width}：列表與內頁的圖片都在內容欄內、高度一致不被拉變形`, async () => {
    for (const route of ['/news', '/news-detail?id=211410289347262_1001']) {
      const { page, browser } = await openPage(server.url, route, { width, setup, reducedMotion: 'reduce' })
      try {
        await page.waitForSelector('main img')
        await page.evaluate(() => Promise.all([...document.querySelectorAll('main img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}) })))
        const bad = await page.evaluate(() => {
          const W = document.documentElement.clientWidth
          const L = W >= 768 ? W * 0.05 : 28
          const R = W >= 768 ? W * 0.95 : W - 16
          const out = []
          for (const img of document.querySelectorAll('main img')) {
            const b = img.getBoundingClientRect()
            if (b.width < 2) continue
            if (b.left < L - 2 || b.right > R + 2) out.push(`${img.getAttribute('src')} 超出內容欄`)
            const fit = getComputedStyle(img).objectFit
            if (fit !== 'cover' && fit !== 'contain') out.push(`${img.getAttribute('src')} 沒設 object-fit，會被拉變形`)
          }
          // 同一排的圖片高度要一致
          const rows = new Map()
          for (const img of document.querySelectorAll('main img')) {
            const b = img.getBoundingClientRect(); if (b.width < 2) continue
            const k = Math.round(b.top); rows.set(k, [...(rows.get(k) || []), Math.round(b.height)])
          }
          for (const [top, hs] of rows) if (Math.max(...hs) - Math.min(...hs) > 2) out.push(`y=${top} 同排圖片高度不一：${hs.join('/')}`)
          return out
        })
        assert.deepEqual(bad, [], route)
      } finally { await browser.close() }
    }
  })
}
