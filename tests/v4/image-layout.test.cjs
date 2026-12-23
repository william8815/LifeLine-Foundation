// 手機與平板寬度的圖片排版要一致：
// 1. 圖片不可超出內容欄（左右滑動的截圖列除外）
// 2. 寬度不到內容欄 60% 的圖，必須和同一列其他圖並排（不能一張窄圖單獨放在旁邊）
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage } = require('./helpers.cjs')
const { ALL_ROUTES } = require('./routes.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

function audit() {
  const W = document.documentElement.clientWidth
  const md = W >= 768
  const colL = md ? W * 0.05 : 28
  const colR = md ? W * 0.95 : W - 16
  const colW = colR - colL
  const inScroller = (el) => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n).overflowX
      if (s === 'auto' || s === 'scroll') return true
    }
    return false
  }
  const visible = (el) => {
    const b = el.getBoundingClientRect()
    return b.width >= 100 && b.height >= 40 && getComputedStyle(el).visibility !== 'hidden'
  }
  const media = [...document.querySelectorAll('main img, main video, main svg')].filter(visible)
  const bad = []
  for (const el of media) {
    if (el.tagName.toLowerCase() === 'svg' || inScroller(el)) continue
    const b = el.getBoundingClientRect()
    const name = el.dataset.testid || (el.getAttribute('src') || '').split('/').pop().replace(/-[\w-]{8}\.(\w+)$/, '.$1')
    if (b.left < colL - 2 || b.right > colR + 2) bad.push(`${name} 超出內容欄（左 ${Math.round(b.left)}／右 ${Math.round(W - b.right)}）`)
    if (b.width < colW * 0.6) {
      const peers = media.filter((o) => o !== el && Math.abs(o.getBoundingClientRect().top - b.top) < 4)
      if (!peers.length) bad.push(`${name} 只有 ${Math.round(b.width)}px 寬，單獨放在一列`)
    }
  }
  return bad
}

for (const width of [375, 390, 768, 820, 1000]) {
  test(`圖片排版 ${width}：14 頁的圖片都對齊內容欄，窄圖一定成組並排`, async () => {
    const found = []
    for (const r of ALL_ROUTES) {
      const { page, browser } = await openPage(server.url, r, { width, reducedMotion: 'reduce' })
      try {
        for (const msg of await page.evaluate(audit)) found.push(`${r} ${msg}`)
      } finally { await browser.close() }
    }
    assert.deepEqual(found, [])
  })
}

test('首頁四項服務手機版順序一致：標題 → 圖 → 說明', async () => {
  const { page, browser } = await openPage(server.url, '/', { width: 375 })
  try {
    const order = await page.locator('#services article').evaluateAll((arts) => arts.map((a) => {
      const h = a.querySelector('h3').getBoundingClientRect().top
      const img = a.querySelector('img').getBoundingClientRect().top
      const p = [...a.querySelectorAll('p')].filter((x) => x.offsetParent)[0].getBoundingClientRect().top
      return h < img && img < p
    }))
    assert.deepEqual(order.slice(0, 3), [true, true, true])
  } finally { await browser.close() }
})

test('文字欄寬：手機與平板，超過 50 字的段落不會被擠成不到內容欄 45% 的窄條', async () => {
  const found = []
  for (const width of [375, 768, 820, 1000]) {
    for (const r of ALL_ROUTES) {
      const { page, browser } = await openPage(server.url, r, { width, reducedMotion: 'reduce' })
      try {
        const res = await page.evaluate(() => {
          const W = document.documentElement.clientWidth
          const colW = W >= 768 ? W * 0.9 : W - 44
          return [...document.querySelectorAll('main p, main li, main dd, main blockquote')]
            .filter((e) => e.offsetParent && e.innerText.trim().length > 50 && !e.querySelector('p,li'))
            .filter((e) => e.getBoundingClientRect().width < colW * 0.45)
            .map((e) => `${Math.round(e.getBoundingClientRect().width)}px「${e.innerText.trim().slice(0, 12)}…」`)
        })
        for (const m of res) found.push(`${width} ${r} ${m}`)
      } finally { await browser.close() }
    }
  }
  assert.deepEqual(found, [])
})

// 大標題某一行只剩標點（例如「。」單獨掉到下一行）
function orphanPunct() {
  const out = []
  for (const h of document.querySelectorAll('main h1, main h2')) {
    const lines = new Map()
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      for (let i = 0; i < n.data.length; i++) {
        const ch = n.data[i]
        if (!ch.trim()) continue
        const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1)
        const b = r.getBoundingClientRect()
        if (!b.width) continue
        const key = Math.round(b.top / 8)
        lines.set(key, (lines.get(key) || '') + ch)
      }
    }
    for (const s of lines.values()) if (/^[。，、！？：；」』）.,!?]+$/.test(s)) out.push(`「${h.innerText.replace(/\s+/g, '')}」有一行只有「${s}」`)
  }
  return out
}

test('標題斷行：6 種寬度下，大標題不會有一行只剩標點', async () => {
  const found = []
  for (const width of [375, 390, 768, 820, 1024, 1440]) {
    for (const r of ALL_ROUTES) {
      const { page, browser } = await openPage(server.url, r, { width, reducedMotion: 'reduce' })
      try { for (const m of await page.evaluate(orphanPunct)) found.push(`${width} ${r} ${m}`) } finally { await browser.close() }
    }
  }
  assert.deepEqual(found, [])
})
