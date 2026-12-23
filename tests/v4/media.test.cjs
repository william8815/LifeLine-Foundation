// 原站圖片／影片素材補回各頁：圖片都要真的載入（naturalWidth > 0），且不超過 300KB
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

// 等 lazy 圖片進入視窗後載入完成，回傳每張圖的 src 與 naturalWidth
async function loadedImages(page, selector) {
  const imgs = page.locator(selector)
  const n = await imgs.count()
  const out = []
  for (let i = 0; i < n; i++) {
    const img = imgs.nth(i)
    await img.scrollIntoViewIfNeeded()
    await page.waitForFunction((el) => el.complete && el.naturalWidth > 0, await img.elementHandle(), { timeout: 5000 })
    out.push(await img.evaluate((el) => ({ src: el.currentSrc || el.src, w: el.naturalWidth, alt: el.alt })))
  }
  return out
}

async function assertSmall(page, srcs) {
  for (const src of srcs) {
    const res = await page.request.get(src)
    const size = (await res.body()).length
    assert.ok(size < 300 * 1024, `${src} 為 ${Math.round(size / 1024)}KB，超過 300KB`)
  }
}

const CASES = [
  { route: '/service-emergency', sel: '[data-testid="step-img"]', n: 4 },
  { route: '/service-emergency', sel: '[data-testid="wear-img"]', n: 3 },
  { route: '/service-fall-detection', sel: '[data-testid="feature-icon"]', n: 4, decorative: true },
  { route: '/service-tracking', sel: '[data-testid="app-shot"]', n: 2 },
  { route: '/about-origin', sel: '[data-testid="origin-photo"]', n: 1 },
  { route: '/about-org', sel: '[data-testid="org-photo"]', n: 2 },
  { route: '/donate', sel: '[data-testid="donate-photo"]', n: 1 },
  { route: '/service-home-care', sel: '[data-testid="area-map"]', n: 1 },
]

for (const c of CASES) {
  test(`素材：${c.route} 的 ${c.sel} 有 ${c.n} 張圖都載入且有替代文字`, async () => {
    const { page, browser } = await openPage(server.url, c.route)
    try {
      const imgs = await loadedImages(page, c.sel)
      assert.equal(imgs.length, c.n)
      // 裝飾用圖示旁已有標題文字，alt 應為空字串；其餘圖片必須有替代文字
      for (const im of imgs) assert.ok(c.decorative ? im.alt === '' : im.alt.length > 0, `${im.src} 的 alt 不符`)
      await assertSmall(page, imgs.map((im) => im.src))
    } finally { await browser.close() }
  })
}

test('素材：老人協尋 App 截圖隨簡體切換為 _cn 版本', async () => {
  const { page, browser } = await openPage(server.url, '/service-tracking', { locale: 'zh-CN' })
  try {
    const imgs = await loadedImages(page, '[data-testid="app-shot"]')
    assert.equal(imgs.length, 2)
    assert.ok(imgs.every((im) => /_cn[.-]/.test(im.src)), imgs.map((im) => im.src).join(', '))
  } finally { await browser.close() }
})

test('素材：家醫頁是正式的醫師推薦影片（壓縮後 mp4＋封面，不再是範例）', async () => {
  const { page, browser } = await openPage(server.url, '/service-home-care')
  try {
    const video = page.locator('[data-testid="home-care-video"]')
    await video.scrollIntoViewIfNeeded()
    assert.ok(await video.isVisible())
    assert.ok(await video.getAttribute('poster'))
    const src = await video.locator('source').getAttribute('src')
    assert.match(src, /home-care-video[.-][^/]*mp4$/)
    assert.doesNotMatch(await video.getAttribute('poster'), /sample/)
    const res = await page.request.get(new URL(src, server.url).href)
    assert.equal(res.status(), 200)
    assert.match(res.headers()['content-type'] || '', /video\/mp4/)
    const mb = (await res.body()).length / 1024 / 1024
    assert.ok(mb < 8, `影片 ${mb.toFixed(1)}MB，手機載入太重（上限 8MB）`)
    assert.doesNotMatch(await page.locator('main').innerText(), /範例影片/)
  } finally { await browser.close() }
})

for (const width of [390, 1440]) {
  test(`頁尾：${width} 寬有 Facebook 與 YouTube 連結（另開新分頁）`, async () => {
    const { page, browser } = await openPage(server.url, '/', { width })
    try {
      for (const host of ['facebook.com', 'youtube.com']) {
        const a = page.locator(`footer a[href*="${host}"]:visible`)
        assert.equal(await a.count(), 1, host)
        assert.equal(await a.getAttribute('target'), '_blank')
        assert.match(await a.getAttribute('rel'), /noopener/)
      }
    } finally { await browser.close() }
  })
}
