// 版面重疊檢查：14 頁 × 390／820／1440，任兩段文字或文字與圖片不得互相壓到
// （重疊超過字高 25% 才算；收合的常見問題答案不計）
// 以「減少動態效果」開啟，量的是動畫結束後的最終版面；sticky／fixed 元素（頁首、章節列、手機底部按鈕）會隨捲動蓋住內容，屬預期，排除
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage } = require('./helpers.cjs')
const { ALL_ROUTES } = require('./routes.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

function findOverlaps() {
  const floating = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const p = getComputedStyle(n).position
      if (p === 'fixed' || p === 'sticky') return true
    }
    return false
  }
  const visible = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n)
      if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false
      if (n.classList && n.classList.contains('sr-only')) return false
    }
    // 收合的 <details> 內容不顯示（瀏覽器仍保留座標）
    const closed = el.closest('details:not([open])')
    if (closed && !el.closest('summary')) return false
    return true
  }
  // 被捲動區或 overflow:hidden 切掉的部分看不到：把每個框裁到祖先可見範圍內
  const clip = (el, r) => {
    let { left, top, right, bottom } = r
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n)
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
        const c = n.getBoundingClientRect()
        if (s.overflowX !== 'visible') { left = Math.max(left, c.left); right = Math.min(right, c.right) }
        if (s.overflowY !== 'visible') { top = Math.max(top, c.top); bottom = Math.min(bottom, c.bottom) }
      }
    }
    return { left, top, right, bottom, width: right - left, height: bottom - top }
  }
  const boxes = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let tn = walker.nextNode(); tn; tn = walker.nextNode()) {
    const el = tn.parentElement
    if (!tn.textContent.trim() || !el || !visible(el) || floating(el)) continue
    if (el.closest('svg, video, iframe, select, option')) continue
    const range = document.createRange()
    range.selectNodeContents(tn)
    for (const raw of range.getClientRects()) {
      const r = clip(el, raw)
      if (r.width < 2 || r.height < 2) continue
      boxes.push({ el, kind: 'text', label: tn.textContent.trim().slice(0, 16), r })
    }
  }
  for (const img of document.querySelectorAll('img')) {
    if (!visible(img) || floating(img)) continue
    const r = clip(img, img.getBoundingClientRect())
    if (r.width < 2 || r.height < 2) continue
    boxes.push({ el: img, kind: 'img', label: 'IMG ' + (img.alt || img.src.split('/').pop()).slice(0, 16), r })
  }
  const bad = []
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j]
      if (a.el === b.el) continue
      if (a.kind === 'img' && b.kind === 'img') continue
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left)
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top)
      // 特大標題行距很緊時，上下兩行的字框會重疊幾 px 但字不相碰；重疊超過較矮一方高度的 25% 才算壓到
      if (w > 3 && h > Math.max(4, 0.25 * Math.min(a.r.height, b.r.height))) {
        bad.push(`「${a.label}」× 「${b.label}」 @y=${Math.round(a.r.top + scrollY)}`)
        if (bad.length >= 6) return bad
      }
    }
  }
  return bad
}

for (const width of [390, 820, 1440]) {
  test(`版面重疊：${width} 寬，14 頁沒有區塊互相壓到`, async () => {
    const problems = []
    for (const route of ALL_ROUTES) {
      const { page, browser } = await openPage(server.url, route, { width, reducedMotion: 'reduce' })
      try {
        await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')))
        await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r })))))
        const bad = await page.evaluate(findOverlaps)
        if (bad.length) problems.push(`${route}\n    ${bad.join('\n    ')}`)
      } finally { await browser.close() }
    }
    assert.deepEqual(problems, [], '\n' + problems.join('\n'))
  })
}
