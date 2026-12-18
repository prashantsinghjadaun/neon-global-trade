import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import { log } from 'node:console'
import { env } from 'node:process'
import { chromium } from 'playwright'
import { preview } from 'vite'

const widths = [360, 390, 768, 1024, 1280, 1440]
const expectedSections = Array.from({ length: 17 }, (_, i) => String(i + 1))

async function checkLayout(page) {
  await page.locator('[data-section="17"]').waitFor()
  const report = await page.evaluate(async () => {
    const { document } = globalThis
    const root = document.documentElement
    const all = (selector) => [...document.querySelectorAll(selector)]
    // Exercise lazy assets without changing the initial scroll position.
    const images = [...document.images]
    for (const image of images) image.loading = 'eager'
    await Promise.all(images.map((image) => image.decode()))
    await document.fonts.ready

    const clipped = all('h1, h2, h3, h4, h5, h6, button, [role="button"], a[href]')
      .filter((element) => {
        const box = element.getBoundingClientRect()
        if (!box.width || !box.height) return false
        return (
          box.left < -1 ||
          box.right > root.clientWidth + 1 ||
          (element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1)
        )
      })
      .map((element) => element.getAttribute('aria-label') || element.innerText)
    return {
      sections: all('[data-section]').map((section) => section.dataset.section),
      missing: all('a[href^="#"]')
        .map((link) => link.getAttribute('href'))
        .filter((hash) => !document.getElementById(decodeURIComponent(hash.slice(1)))),
      overflow: root.scrollWidth - root.clientWidth,
      clipped,
      imageCount: images.length,
    }
  })
  assert.deepEqual(report.sections, expectedSections, 'Section order')
  assert.deepEqual(report.missing, [], 'Missing anchor targets')
  assert.equal(report.overflow, 0, 'Horizontal page overflow')
  assert.deepEqual(report.clipped, [], 'Clipped headings or controls')
  assert.ok(report.imageCount > 0, 'Expected product and service images')
}

async function checkMobile(page) {
  const menu = page.getByRole('button', { name: 'Open navigation' })
  const products = page.locator('header').getByRole('link', { name: 'Products', exact: true })
  await menu.click()
  await products.waitFor()
  await page.keyboard.press('Escape')
  await products.waitFor({ state: 'hidden' })
  await menu.click()
  await products.click()
  await page.waitForURL((url) => url.hash === '#products')
  await page.locator('.product-card').first().click()
  const dialog = page.getByRole('dialog')
  await dialog.waitFor()
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
}

async function checkQuote(page) {
  const slide = page.locator('#home [data-slide]')
  assert.equal(await slide.getAttribute('data-slide'), '1')
  await page.getByRole('button', { name: 'Next slide' }).click()
  assert.equal(await slide.getAttribute('data-slide'), '2')
  await page.getByRole('button', { name: 'Previous slide' }).click()
  assert.equal(await slide.getAttribute('data-slide'), '1')

  const route = page.locator('#route-form')
  const air = page.getByRole('radio', { name: /Air/ })
  await air.press('Space')
  assert.ok(await air.isChecked(), 'Air mode selection')
  const continueButton = route.locator('button[type="submit"]')
  await continueButton.click()
  assert.ok(await route.locator('input:invalid, [aria-invalid="true"]').count(), 'Empty route blocked')
  await page.locator('#origin').fill('Tokyo')
  await page.locator('#destination').fill('Tokyo')
  await continueButton.click()
  assert.equal(await page.locator('#destination').getAttribute('aria-invalid'), 'true')
  await page.locator('#destination').fill('Delhi')
  await page.getByRole('button', { name: 'Swap origin and destination' }).click()
  await page.getByLabel('Cargo type').selectOption('Fragile goods')
  await continueButton.click()

  const form = page.locator('#enquiry-form')
  const type = form.locator('select[name="type"]')
  const submit = form.locator('button[type="submit"]')
  assert.equal(await type.inputValue(), 'Business quote')
  assert.equal(await form.locator('input[name=requirement]').inputValue(), 'Air freight · Fragile goods')
  await submit.click()
  await form.locator('[aria-invalid="true"]').first().waitFor()
  assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), null)

  const draft = {
    fullName: 'Test Buyer',
    company: 'Example Trading',
    email: 'buyer@example.com',
    country: 'India',
    requirement: 'Air freight for electronic components',
    message: 'Please quote for ten cartons weighing 100 kg in total.',
  }
  const field = (name) => form.locator(`[name="${name}"]`)
  for (const [name, value] of Object.entries(draft)) await field(name).fill(value)
  await field('email').fill('buyer@-.com')
  await submit.click()
  assert.equal(await field('email').getAttribute('aria-invalid'), 'true')
  await field('email').fill(draft.email)
  await type.selectOption('Import')
  for (const [name, value] of Object.entries(draft)) {
    assert.equal(await field(name).inputValue(), value, `Preserve ${name} when switching enquiry type`)
  }
  // Exercise a blocked write, then retry without retyping the form.
  await page.evaluate(() => {
    const original = globalThis.Storage.prototype.setItem
    globalThis.Storage.prototype.setItem = function () {
      globalThis.Storage.prototype.setItem = original
      throw new Error('Storage unavailable')
    }
  })
  await submit.click()
  await page.getByRole('alert').waitFor()
  assert.equal(await field('email').inputValue(), draft.email)
  await submit.click()
  await page.getByText('Saved on this device', { exact: false }).waitFor()
  const saved = await page.evaluate(() => JSON.parse(globalThis.localStorage.getItem('neon.enquiries')))
  assert.ok(Array.isArray(saved) && saved.length === 1, 'Exactly one enquiry saved')
  assert.equal(saved[0].type, 'Import')
  assert.equal(saved[0].email, draft.email)
  assert.equal(saved[0].route.mode, 'Air')
  assert.equal(saved[0].route.origin, 'Delhi')
  assert.equal(saved[0].route.destination, 'Tokyo')
  await page.reload()
  await page.locator('.local-entries summary').click()
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: /Download .* as JSON/ }).click()
  assert.equal((await download).suggestedFilename(), 'neon-enquiry.json')
  await page.getByRole('button', { name: /Delete saved enquiry/ }).click()
  assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), null)
}

async function checkLinksAndDialogs(page) {
  for (const link of await page.locator('header nav a, footer a, main a[href^="#"]').all()) {
    const hash = await link.getAttribute('href')
    await link.click()
    await page.waitForURL((url) => url.hash === hash)
    const top = await page.locator(hash).evaluate((el) => el.getBoundingClientRect().top)
    const header = await page.locator('header').boundingBox()
    assert.ok(Math.abs(top - header.height) <= 2, `Anchor hidden by header: ${hash}`)
  }
  for (const summary of await page.locator('.document-list summary').all()) {
    await summary.click()
    assert.ok(await summary.evaluate((el) => el.parentElement.open))
    await summary.click()
  }

  const dialog = page.getByRole('dialog')
  for (const card of await page.locator('.service-card,.product-card').all()) {
    await card.click()
    const name = await dialog.locator('h2').innerText()
    assert.ok((await card.innerText()).includes(name))
    await dialog.locator('.btn').click()
    await dialog.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('[name=requirement]').inputValue(), name)
  }
  for (const button of await page.locator('footer nav button').all()) {
    await button.click()
    assert.equal(await page.locator('[name=requirement]').inputValue(), await button.innerText())
  }
  for (const [selector, expected] of [
    ['.header-action', 'General enquiry'],
    ['.hero-actions button', 'Business quote'],
    ['#procurement button', 'Procurement'],
    ['#customs button', 'General enquiry'],
    ['#quality button', 'Business quote'],
    ['#warehousing button', 'Business quote'],
    ['#feedback button', 'Feedback'],
    ['footer .text-link', 'General enquiry'],
  ]) {
    await page.locator(selector).click()
    assert.equal(await page.locator('select[name=type]').inputValue(), expected)
  }
  for (const [selector, types] of [
    ['#network button', ['Buyer', 'Supplier', 'Partnership']],
    ['.shortcuts button', ['Business quote', 'Partnership', 'Import', 'Export', 'General enquiry']],
  ]) {
    for (const [i, expected] of types.entries()) {
      await page.locator(selector).nth(i).click()
      assert.equal(await page.locator('select[name=type]').inputValue(), expected)
    }
  }
}

async function checkAccessibility(page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  assert.deepEqual(
    violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)]),
    [],
    'Accessibility violations',
  )
}

const browser = await chromium.launch({
  // Restricted desktops can run all renderer tasks in a single test process.
  args: env.PW_SINGLE_PROCESS
    ? ['--single-process', '--no-zygote', '--disable-gpu', '--in-process-gpu']
    : [],
})
let server
try {
  if (!env.BASE_URL) server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  const baseURL = env.BASE_URL || server.resolvedUrls.local[0]
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.setDefaultTimeout(10_000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  for (const width of widths) {
    log(`Testing ${width}px`)
    await page.setViewportSize({ width, height: 900 })
    await page.goto(baseURL)
    await checkLayout(page)
    if (width === 390 || width === 1440) {
      if (baseURL.startsWith('http')) await checkAccessibility(page)
      if (width === 390) await checkMobile(page)
      else await checkLinksAndDialogs(page)
      await checkQuote(page)
    }
    assert.deepEqual(errors, [], 'Browser errors')
  }
  log('Homepage checks passed.')
} finally {
  await server?.close()
  await browser.close()
}
