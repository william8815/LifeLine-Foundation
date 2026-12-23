const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const tabName = (k) => t('zh-TW', `donate.methods.${k}.title`)

test('捐款：預設郵政劃撥，切到 ATM 只顯示 ATM 資料', async () => {
  const { page, browser } = await openPage(server.url, '/donate')
  try {
    const list = page.getByRole('tablist')
    assert.equal(await list.getByRole('tab').count(), 4)
    assert.ok(await page.getByText('19578734', { exact: true }).isVisible())
    assert.equal(await list.getByRole('tab', { name: tabName('post') }).getAttribute('aria-selected'), 'true')

    await list.getByRole('tab', { name: tabName('atm') }).click()
    assert.ok(await page.getByText('0001990-0367989', { exact: true }).isVisible())
    assert.ok(await page.getByText('700', { exact: true }).isVisible())
    assert.equal(await page.getByText('19578734', { exact: true }).count(), 0)
    assert.equal(await list.getByRole('tab', { name: tabName('atm') }).getAttribute('aria-selected'), 'true')
    assert.equal(await list.getByRole('tab', { name: tabName('post') }).getAttribute('aria-selected'), 'false')
  } finally { await browser.close() }
})

test('捐款：方向鍵右移切到下一個分頁並取得焦點', async () => {
  const { page, browser } = await openPage(server.url, '/donate')
  try {
    const list = page.getByRole('tablist')
    await list.getByRole('tab', { name: tabName('post') }).focus()
    await page.keyboard.press('ArrowRight')
    const atm = list.getByRole('tab', { name: tabName('atm') })
    assert.equal(await atm.getAttribute('aria-selected'), 'true')
    assert.equal(await atm.evaluate((el) => el === document.activeElement), true)
    assert.ok(await page.getByText('0001990-0367989', { exact: true }).isVisible())
  } finally { await browser.close() }
})

test('捐款：手機底部固定橘色捐款專線', async () => {
  const { page, browser } = await openPage(server.url, '/donate', { width: 390 })
  try {
    const bar = page.getByTestId('donate-call-bar')
    assert.ok(await bar.isVisible())
    assert.equal(await bar.locator('a[href="tel:0287585858"]').count(), 1)
  } finally { await browser.close() }
})
