const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { ROOT, flatKeys, loadLocale, t } = require('./helpers.cjs')

test('zh-TW 與 zh-CN key 完全一致', () => {
  assert.deepEqual(flatKeys(loadLocale('zh-TW')).sort(), flatKeys(loadLocale('zh-CN')).sort())
})

test('v4 子物件的文案兩語都有值且非空', () => {
  const keys = flatKeys(loadLocale('zh-TW')).filter((k) => k.includes('.v4.'))
  for (const k of keys) {
    for (const code of ['zh-TW', 'zh-CN']) {
      const leaves = (v) => (v && typeof v === 'object' ? Object.values(v).flatMap(leaves) : [v])
      for (const v of leaves(t(code, k))) {
        assert.ok(typeof v === 'string' && v.trim().length > 0, `${code} ${k} 為空`)
      }
    }
  }
})

test('地址一律 552 號 15 樓', () => {
  assert.doesNotMatch(JSON.stringify(loadLocale('zh-TW')), /550 號|[^1]5 樓/)
  const footer = fs.readFileSync(path.join(ROOT, 'src/components/layout/Footer.vue'), 'utf8')
  assert.doesNotMatch(footer, /550/)
})
