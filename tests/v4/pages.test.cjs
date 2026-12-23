// 對所有已改版頁面做共用檢查：溢出、圓角陰影漸層、裸 key、預渲染、hydration、單一 h1
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, flatKeys, loadLocale, distHtml } = require('./helpers.cjs')
const { V4_ROUTES, ALL_ROUTES } = require('./routes.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const KEYS = flatKeys(loadLocale('zh-TW')).filter((k) => k.length >= 8)

const RUNS = [
  { width: 390, locale: 'zh-TW' },
  { width: 820, locale: 'zh-TW' },
  { width: 1440, locale: 'zh-TW' },
  { width: 1440, locale: 'zh-CN' },
]

for (const route of V4_ROUTES) {
  for (const run of RUNS) {
    test(`${route} @${run.width} ${run.locale}`, async () => {
      const { page, browser, consoleErrors } = await openPage(server.url, route, run)
      try {
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        assert.ok(overflow <= 0, `橫向溢出 ${overflow}px`)

        const styled = await page.evaluate(() => {
          const bad = []
          for (const el of document.querySelectorAll('main *, header *, footer *, main, header, footer')) {
            const s = getComputedStyle(el)
            // 不參與排版的元素（如 <video> 內的 <source>）計算樣式為空字串，視為無樣式
            if ((s.borderRadius && s.borderRadius !== '0px') || (s.boxShadow && s.boxShadow !== 'none') || s.backgroundImage.includes('gradient')) {
              bad.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} r=${s.borderRadius} sh=${s.boxShadow.slice(0, 30)}`)
            }
          }
          return bad.slice(0, 5)
        })
        assert.deepEqual(styled, [], '有圓角／陰影／漸層')

        const text = await page.evaluate(() => document.body.innerText)
        const leaked = KEYS.filter((k) => text.includes(k))
        assert.deepEqual(leaked, [], '畫面出現語系 key')

        assert.equal(await page.locator('h1').count(), 1, 'h1 數量不是 1')

        if (run.locale === 'zh-TW') {
          assert.ok(!consoleErrors.some((e) => /Hydration/i.test(e)), 'hydration 錯誤：' + consoleErrors.join(' | '))
          if (route !== '/news-detail') {
            const h1 = (await page.locator('h1').innerText()).replace(/\s/g, '')
            assert.ok(distHtml(route).replace(/<[^>]+>/g, '').replace(/\s/g, '').includes(h1.slice(0, 4)), `預渲染 HTML 不含標題「${h1.slice(0, 4)}」`)
          }
        }
      } finally {
        await browser.close()
      }
    })
  }
}

test('所有頁面都已改版', () => {
  assert.deepEqual([...V4_ROUTES].sort(), [...ALL_ROUTES].sort())
})
