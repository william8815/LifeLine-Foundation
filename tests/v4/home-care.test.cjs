const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startServer, openPage, t } = require('./helpers.cjs')

let server
before(async () => { server = await startServer() })
after(async () => { await server.close() })

const S = (k) => t('zh-TW', 'service_home_care.survey.' + k)

// 攔截縣市／鄉鎮區 API（fetchCityOptions 讀 data[0].Childs[].Name/Code；fetchDistOptions 讀 data[0].Childs[].Name/Code/Zip）
// 並把 submitSurvey 動態建立的 <a href="mailto:..."> 的 click 改成只記錄 href
const setup = async (page) => {
  await page.route(/\/api\/zip\/tw\/$/, (r) => r.fulfill({ json: [{ Childs: [{ Name: '臺北市', Code: '63' }] }] }))
  await page.route(/\/api\/zip\/tw\/63$/, (r) => r.fulfill({ json: [{ Childs: [{ Name: '信義區', Code: '6300200', Zip: '110' }] }] }))
  await page.addInitScript(() => {
    window.__mailto = []
    HTMLAnchorElement.prototype.click = function () { window.__mailto.push(this.href) }
  })
}

const toStep4ByNo = async (page) => {
  const survey = page.getByTestId('home-care-survey')
  await survey.getByRole('button', { name: S('step1_no') }).first().click()
  await survey.getByText(S('reason_paperwork'), { exact: true }).click()
  await survey.getByRole('button', { name: S('next_step') }).click()
  await survey.getByRole('button', { name: S('submit_button') }).first().waitFor()
  return survey
}

test('家醫計畫：A～D 四段', async () => {
  const { page, browser } = await openPage(server.url, '/service-home-care', { width: 1440 })
  try {
    for (const id of ['a', 'b', 'c', 'd']) assert.equal(await page.locator(`main section#${id}`).count(), 1, `缺少 #${id}`)
  } finally { await browser.close() }
})

test('評估表：「否」路徑不填直接送出 → 出現必填錯誤、不寄信', async () => {
  const { page, browser } = await openPage(server.url, '/service-home-care', { width: 1440, setup })
  try {
    const survey = await toStep4ByNo(page)
    await survey.getByRole('button', { name: S('submit_button') }).first().click()
    assert.ok(await survey.getByText(S('required_field')).count() >= 1, '沒有出現必填錯誤')
    assert.deepEqual(await page.evaluate(() => window.__mailto), [])
  } finally { await browser.close() }
})

test('評估表：填完必填 → 產生含診所名稱的 mailto', async () => {
  const { page, browser } = await openPage(server.url, '/service-home-care', { width: 1440, setup })
  try {
    const survey = await toStep4ByNo(page)
    const after = (label) => survey.locator('label', { hasText: label }).first().locator('xpath=following::input[1]')
    await after(S('clinic_name')).fill('測試診所甲')
    await survey.getByPlaceholder(S('name_placeholder')).fill('王小明')
    await survey.getByPlaceholder(S('phone_placeholder')).fill('0287585858')
    await survey.getByPlaceholder(S('email_placeholder')).fill('a@example.com')
    await survey.getByText(S('clinic_family'), { exact: true }).click()
    const city = survey.locator('select').filter({ has: page.locator('option', { hasText: S('select_city') }) })
    await city.locator('option', { hasText: '臺北市' }).waitFor({ state: 'attached' })
    await city.selectOption('臺北市')
    const dist = survey.locator('select').filter({ has: page.locator('option', { hasText: S('select_district') }) })
    await dist.locator('option', { hasText: '信義區' }).waitFor({ state: 'attached' })
    await dist.selectOption('信義區')
    await survey.getByPlaceholder(S('address_detail')).fill('忠孝東路五段 552 號')
    await survey.getByRole('button', { name: S('submit_button') }).first().click()
    const links = await page.evaluate(() => window.__mailto)
    assert.equal(links.length, 1, '應送出一次')
    assert.ok(links[0].startsWith('mailto:'))
    assert.ok(decodeURIComponent(links[0]).includes('測試診所甲'))
  } finally { await browser.close() }
})
