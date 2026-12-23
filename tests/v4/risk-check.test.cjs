const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const YES = t('zh-TW', 'service_risk_check.v4.yes')
const NO = t('zh-TW', 'service_risk_check.v4.no')
const answer = (page, label) => page.getByRole('group', { name: t('zh-TW', 'service_risk_check.v4.answer_group') }).getByRole('button', { name: label })

test('是×5、否×4 → 高風險；清除重來回到第 1 題', async () => {
  const { page, browser } = await openPage(server.url, '/service-risk-check', { width: 1440 })
  try {
    for (let i = 0; i < 5; i++) await answer(page, YES).click()
    for (let i = 0; i < 4; i++) await answer(page, NO).click()
    const result = page.getByTestId('risk-result')
    await result.waitFor()
    assert.ok((await result.innerText()).includes(t('zh-TW', 'service_risk_check.result.high_risk_title')))
    assert.ok(await page.locator('main a[href="tel:0287585858"]').count() >= 1, '高風險要有撥打按鈕')
    await page.getByRole('button', { name: t('zh-TW', 'service_risk_check.v4.retry') }).click()
    assert.ok((await page.locator('main').innerText()).includes('Q 01 / 09'))
  } finally { await browser.close() }
})

test('否×9 → 低風險，顯示兩個追問', async () => {
  const { page, browser } = await openPage(server.url, '/service-risk-check', { width: 1440 })
  try {
    for (let i = 0; i < 9; i++) await answer(page, NO).click()
    const text = await page.getByTestId('risk-result').innerText()
    assert.ok(text.includes(t('zh-TW', 'service_risk_check.result.low_risk_title')))
    assert.ok(text.includes(t('zh-TW', 'service_risk_check.result.low_risk_q1')))
    assert.ok(text.includes(t('zh-TW', 'service_risk_check.result.low_risk_q2')))
  } finally { await browser.close() }
})

test('上一題回到前一題', async () => {
  const { page, browser } = await openPage(server.url, '/service-risk-check', { width: 1440 })
  try {
    await answer(page, YES).click()
    assert.ok((await page.locator('main').innerText()).includes('Q 02 / 09'))
    await page.getByRole('button', { name: t('zh-TW', 'service_risk_check.v4.prev') }).click()
    assert.ok((await page.locator('main').innerText()).includes('Q 01 / 09'))
  } finally { await browser.close() }
})

test('手機 390 底部固定撥打列', async () => {
  const { page, browser } = await openPage(server.url, '/service-risk-check', { width: 390 })
  try {
    const bar = page.getByTestId('risk-call-bar')
    assert.equal(await bar.locator('a[href="tel:0287585858"]').count(), 1)
    assert.equal(await bar.evaluate((el) => getComputedStyle(el).position), 'sticky')
  } finally { await browser.close() }
})
