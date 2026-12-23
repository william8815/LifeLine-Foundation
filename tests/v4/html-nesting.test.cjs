// 和 npm run dev 同一套檢查：Vue 編譯器（開發版）的 HTML 巢狀規則，
// 例如 <figcaption> 只能放在 <figure> 裡；違反會造成 hydration 錯誤
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..', '..')
const { parse } = require('@vue/compiler-sfc')
const { compile } = require(path.join(ROOT, 'node_modules/@vue/compiler-dom/dist/compiler-dom.cjs.js'))

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.vue') ? [path.join(d, e.name)] : [])

test('HTML 巢狀：所有 .vue 範本沒有開發模式的巢狀警告', () => {
  const found = []
  for (const f of walk(path.join(ROOT, 'src'))) {
    const { descriptor } = parse(fs.readFileSync(f, 'utf8'), { filename: f })
    if (!descriptor.template) continue
    compile(descriptor.template.content, {
      onWarn: (w) => found.push(`${path.relative(ROOT, f)}:${descriptor.template.loc.start.line + w.loc.start.line - 1} ${w.message.split(',')[0]}`),
      onError: () => {},
    })
  }
  assert.deepEqual(found, [])
})
