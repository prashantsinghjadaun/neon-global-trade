import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import { log } from 'node:console'
import { argv, env } from 'node:process'
import { URL } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { checkContrast } from './contrast.mjs'
import { checkChain } from './chain.mjs'
import { checkDialogs, checkRapidReopen } from './dialogs.mjs'
import { checkHeroFailures } from './hero-failures.mjs'
import { checkLabels } from './labels.mjs'
import { checkLogoTargets } from './logo-targets.mjs'
import { checkMenuResize } from './menu-resize.mjs'
import { checkMixedInput, checkTouch } from './mixed-input.mjs'
import { checkRecovery } from './storage-recovery.mjs'

const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]
const expectedSections = Array.from({ length: 17 }, (_, i) => String(i + 1))

async function checkLayout(page) {
  await page.locator('[data-section="17"]').waitFor()
  // Mount both image grids on approach, then check every local photograph.
  for (const [grid, count] of [['.services-grid', 5], ['.product-grid', 8]]) {
    await page.locator(grid).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await page.locator(grid + ' img').nth(count - 1).waitFor()
  }
  await page.evaluate(() => globalThis.scrollTo({ top: 0, behavior: 'instant' }))
  const report = await page.evaluate(async () => {
    const { document } = globalThis
    const root = document.documentElement
    const all = (selector) => [...document.querySelectorAll(selector)]
    const images = [...document.images]
    for (const image of images) image.loading = 'eager'
    await Promise.all(images.map((image) => image.decode()))
    await document.fonts.ready

    // This utility appears only in the tests. A release build must not scan fixtures.
    const probe = document.createElement('div')
    probe.className = 'z-[91234]'
    document.body.append(probe)
    const fixtureZIndex = globalThis.getComputedStyle(probe).zIndex
    probe.remove()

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
      fixtureZIndex,
      clipped,
      imageCount: new Set(images.map(img => img.src).filter(src => src.endsWith('.webp'))).size,
    }
  })
  assert.deepEqual(report.sections, expectedSections, 'Section order')
  assert.deepEqual(report.missing, [], 'Missing anchor targets')
  assert.equal(report.overflow, 0, 'Horizontal page overflow')
  assert.deepEqual(report.clipped, [], 'Clipped headings or controls')
  assert.equal(report.fixtureZIndex, 'auto', 'Tailwind should only scan application sources')
  assert.equal(report.imageCount, 16, 'All distinct WebP photos should decode')
}

// These compact layouts must expose the next action without a second scroll.
async function checkCompactControls(page) {
  const { width, height } = page.viewportSize()
  const header = (await page.locator('header').boundingBox()).height
  async function inView(controls, count) {
    const boxes = await controls.evaluateAll(nodes => nodes.map(node => {
      const { top, bottom } = node.getBoundingClientRect()
      return [top, bottom]
    }))
    assert.equal(boxes.length, count)
    for (const [top, bottom] of boxes) {
      assert.ok(top >= header && bottom <= height && bottom - top >= 44,
        controls + ' must fit below the header with a 44px target at ' + width + '×' + height)
    }
  }

  if (width > height) {
    await page.evaluate(() => globalThis.scrollTo({ top: 0, behavior: 'instant' }))
    await inView(page.locator('.hero-actions > *'), 2)
    if (width === 844) await inView(page.locator('.slide-controls button'), 2)
    await page.locator('.menu-toggle').press('Enter')
    await page.locator('#primary').waitFor()
    await inView(page.locator('#primary a'), 6)
    await page.keyboard.press('Escape')
    await page.locator('#primary').waitFor({ state: 'hidden' })
  }

  await page.locator('#contact').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
  await inView(page.locator('.shortcuts button'), 5)
  if (width <= 390) await inView(page.locator('[name=fullName]'), 1)
}

async function waitForLanding(page, id, active = id) {
  await page.waitForFunction(({ id, active }) => {
    const { document } = globalThis
    const section = document.getElementById(id)
    const bar = document.querySelector('header')?.getBoundingClientRect()
    if (!section || bar?.top !== 0) return false
    // All other anchors and every mobile jump must still land flush with the bar.
    const adjusted = globalThis.innerWidth >= 960 && section.matches('#about, #products, #services, #contact')
    const margin = adjusted ? parseFloat(globalThis.getComputedStyle(section).scrollMarginTop) : 0
    const current = document.querySelector('header [aria-current]')?.getAttribute('href')
    const aligned = Math.abs(section.getBoundingClientRect().top - margin - bar.bottom) <= 2
    return aligned && (!active || current === '#' + active)
  }, { id, active })
}

async function checkDesktopLandings(page, baseURL) {
  await page.goto('about:blank')
  await page.goto(baseURL)
  await page.locator('footer').waitFor()
  await page.evaluate(() => globalThis.document.fonts.ready)
  // Measure the actual content independently of CSS scroll margins.
  for (const [height, gaps] of [
    [900, { about: 36, products: 36, services: 40, contact: 31 }],
    [809, { about: 36, products: 4, services: 40, contact: 31 }],
  ]) {
    await page.setViewportSize({ width: 1440, height })
    const bar = await page.locator('header').boundingBox()
    assert.equal(bar.height, 80)
    for (const [id, gap] of Object.entries(gaps)) {
      await page.locator(`#primary [href="#${id}"]`).click()
      await page.waitForURL(url => url.hash === '#' + id)
      await waitForLanding(page, id)
      const edge = await page.locator(`#${id} > :first-child`).boundingBox()
      assert.ok(Math.abs(edge.y - bar.height - gap) <= 2, `Unexpected gap for #${id} at 1440×${height}`)
      await checkVisibleContent(page, id)
    }
  }
}

async function checkVisibleContent(page, id) {
  const groups = {
    about: [['.about-points li', 6], ['#feedback > *', 3]],
    products: [['.product-filters button', 4], ['.product-card', 8], ['.product-title svg', 8]],
    services: [['.service-card', 5], ['.service-card[data-active=true] .service-photo', 1]],
    contact: [
      ['.shortcuts button', 5],
      ['#enquiry-form :is(input, select, textarea)', 7],
      ['#enquiry-form button[type=submit]', 1],
    ],
  }
  for (const [selector, count] of [[`#${id} .heading`, 1], ...groups[id]]) {
    const visible = await page.locator(selector).evaluateAll(nodes => {
      const bar = globalThis.document.querySelector('header').getBoundingClientRect()
      return nodes.filter(node => {
        const { top, bottom, left, right, width, height } = node.getBoundingClientRect()
        return width > 0 && height > 0 && left >= 0 && right <= globalThis.innerWidth
          && top >= bar.bottom && bottom <= globalThis.innerHeight
      }).length
    })
    assert.equal(visible, count, `Expected ${count} fully visible elements for ${selector}`)
  }
}

async function checkFragments(page, baseURL, width) {
  for (const id of ['network', 'about', 'products', 'services', 'contact']) {
    await page.goto('about:blank')
    await page.goto(baseURL + '#' + id)
    await page.locator('footer').waitFor()
    await page.evaluate(() => globalThis.document.fonts.ready)
    await waitForLanding(page, id)
    await page.reload()
    await waitForLanding(page, id)
  }
  if (width <= 390) {
    const field = await page.locator('[name=fullName]').boundingBox()
    assert.ok(field.y + field.height <= page.viewportSize().height, 'First field should fit on screen')
    assert.equal(await page.locator('.shortcuts button:visible').count(), 5)
  }

  const navigate = async (id) => {
    if (width < 960) await page.getByRole('button', { name: 'Open navigation' }).click()
    await page.locator('header nav a[href="#' + id + '"]').click()
    await waitForLanding(page, id)
  }
  await navigate('products')
  await navigate('network')
  await page.goBack()
  await waitForLanding(page, 'products')
  await page.goForward()
  await waitForLanding(page, 'network')

  const historyLength = () => page.evaluate(() => globalThis.history.length)
  const count = await historyLength()
  for (const id of ['documents', 'customs', 'quality']) {
    await page.locator('#' + id).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await waitForLanding(page, id, 'services')
  }
  assert.equal(await historyLength(), count)
  assert.equal(new URL(page.url()).hash, '#network')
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

const draft = {
  fullName: 'Test Buyer',
  company: 'Example Trading',
  email: 'buyer+orders@example.com',
  country: 'India',
  requirement: 'Air freight for cotton rolls',
  message: 'Please quote for ten cartons weighing 100 kg in total.',
}

async function checkEnquirySync(page, baseURL, errors) {
  const other = await page.context().newPage()
  other.setDefaultTimeout(5000)
  other.on('pageerror', (error) => errors.push(error.message))
  other.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  const list = other.locator('.local-entries')
  const note = other.locator('[name=message]')
  const unsaved = 'Unrelated draft for a separate order'
  const downloads = []
  other.on('download', (file) => downloads.push(file.suggestedFilename()))
  const submitSample = async () => {
    for (const [name, value] of Object.entries(draft)) {
      await page.locator(`[name="${name}"]`).fill(value)
    }
    await page.locator('#enquiry-form [type=submit]').click()
  }
  try {
    await page.goto(baseURL)
    await submitSample()
    await page.locator('.saved').waitFor()
    const snapshot = await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries'))
    await other.goto(baseURL)
    await list.locator('summary').click()
    await note.fill(unsaved)
    await page.locator('.local-entries summary').click()
    await page.getByRole('button', { name: /Delete saved enquiry/ }).click()
    await list.waitFor({ state: 'detached' })
    assert.equal(await other.locator('[aria-label^="Download "]').count(), 0)
    assert.equal(await note.inputValue(), unsaved)

    // A new save must reach the other tab. Remote deletion also clears the confirmation.
    await submitSample()
    await page.locator('.saved').waitFor()
    await list.locator('summary').click()
    await other.getByRole('button', { name: /Delete saved enquiry/ }).click()
    await page.locator('.saved').waitFor({ state: 'detached' })

    // Same-document writes emit no storage event. Simulate missed events, then resume.
    await other.evaluate((value) => {
      globalThis.localStorage.setItem('neon.enquiries', value)
      globalThis.dispatchEvent(new globalThis.Event('focus'))
    }, snapshot)
    await list.locator('summary').click()
    // Change storage and invoke the old control in one task, before listeners can run.
    await list.locator('[aria-label^="Download "]').evaluate((control) => {
      globalThis.localStorage.removeItem('neon.enquiries')
      control.click()
    })
    await list.waitFor({ state: 'detached' })
    await other.evaluate((value) => {
      globalThis.localStorage.setItem('neon.enquiries', value)
      globalThis.document.dispatchEvent(new globalThis.Event('visibilitychange'))
    }, snapshot)
    await list.locator('summary').click()
    await list.locator('[aria-label^="Download "]').evaluate((control) => {
      const storage = globalThis.Storage.prototype
      const original = storage.getItem
      try {
        storage.getItem = () => { throw new Error('Read blocked') }
        control.click()
      } finally {
        storage.getItem = original
      }
    })
    await list.waitFor({ state: 'detached' })
    assert.equal(await other.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), snapshot)
    assert.deepEqual(downloads, [], 'Stale and unreadable entries cannot be exported')
    assert.equal(await note.inputValue(), unsaved)
    // A failed parse must not turn the next save into an overwrite.
    const unreadable = '{invalid'
    await page.evaluate((value) => globalThis.localStorage.setItem('neon.enquiries', value), unreadable)
    await submitSample()
    await page.getByRole('alert').waitFor()
    assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), unreadable)
    assert.equal(await page.locator('[name=message]').inputValue(), draft.message)
    await page.evaluate(() => globalThis.localStorage.removeItem('neon.enquiries'))
  } finally {
    await other.close()
  }
}

async function checkRouteSubmission(page) {
  const origin = page.locator('#origin')
  const destination = page.locator('#destination')
  const start = page.getByRole('button', { name: 'Start enquiry' })
  const shipment = page.locator('.context-line')
  const notes = page.locator('[name=message]')
  const air = page.getByRole('radio', { name: 'Air' })
  await air.press('Space')
  await page.getByLabel('Cargo type').selectOption('Fragile goods')
  await notes.fill('Keep upright during loading.')

  // Prepare a shipment first, so a rejected edit must leave the contact draft intact.
  const actions = [() => origin.press('Enter'), () => destination.press('Enter'), () => start.click()]
  for (const submit of actions) {
    for (const [from, to] of [['Oslo', 'Tokyo'], ['Hanoi', 'Delhi']]) {
      await origin.fill(from)
      await destination.fill(to)
      await submit()
      assert.deepEqual(await shipment.allTextContents(), [`Air · ${from} → ${to}`, 'Cargo · Fragile goods'])
      assert.equal(await page.locator('[name=requirement]').inputValue(), 'Air freight')
    }
    for (const [from, to, invalid] of [
      ['', '', 'origin'], ['Oslo', '', 'destination'],
      ['', 'Tokyo', 'origin'], ['Oslo', 'oslo', 'destination'],
    ]) {
      await origin.fill(from)
      await destination.fill(to)
      await submit()
      assert.equal(
        await page.locator('#' + invalid + '[aria-invalid="true"]:focus').count(),
        1,
        'Start enquiry and Enter must both validate the route and focus the first error',
      )
      assert.ok(await page.locator('#' + invalid + '-error').isVisible())
      assert.deepEqual(await shipment.allTextContents(), ['Air · Hanoi → Delhi', 'Cargo · Fragile goods'])
    }
  }
  await origin.fill('')
  await destination.fill('')
  await page.getByRole('button', { name: 'Request a quote', exact: true }).press('Enter')
  assert.deepEqual(await shipment.allTextContents(), ['Cargo · Fragile goods'])
  assert.equal(await page.locator('[name=requirement]').inputValue(), 'Air freight')
  assert.equal(await notes.inputValue(), 'Keep upright during loading.')
  assert.ok(await air.isChecked())
}

async function checkQuote(page) {
  const slide = page.locator('#home [data-slide]')
  assert.equal(await slide.getAttribute('data-slide'), '1')
  const height = (await slide.boundingBox()).height
  const suggestion = { sea: 'City or port', air: 'City or airport', land: 'City or address' }
  for (const [direction, number, image] of [
    ['Next', '2', 'air'], ['Next', '3', 'land'], ['Next', '1', 'sea'],
    ['Previous', '3', 'land'], ['Next', '1', 'sea'],
  ]) {
    await page.getByRole('button', { name: direction + ' slide' }).click()
    assert.equal(await slide.getAttribute('data-slide'), number)
    await slide.locator('img.' + image + '[aria-hidden=false]').waitFor()
    for (const id of ['#origin', '#destination']) {
      assert.equal(await page.locator(id).getAttribute('placeholder'), suggestion[image])
    }
    assert.equal((await slide.boundingBox()).height, height, 'Slide height stays stable')
  }

  const route = page.locator('#route-form')
  const air = page.getByRole('radio', { name: /Air/ })
  await air.press('Space')
  assert.ok(await air.isChecked(), 'Air mode selection')
  const continueButton = route.locator('button[type="submit"]')
  const heroQuote = page.locator('.hero-actions button')
  await heroQuote.click()
  assert.equal(await page.locator('.context-line').count(), 0, 'General quote needs no route')
  assert.equal(await page.locator('[name=requirement]').inputValue(), 'Air freight')
  await continueButton.click()
  assert.equal(await page.locator('#origin').getAttribute('aria-invalid'), 'true')
  await page.locator('#origin').fill('Oslo')
  await heroQuote.click()
  assert.equal(await page.locator('#destination').getAttribute('aria-invalid'), 'true')
  await page.locator('#destination').fill('Oslo')
  await continueButton.click()
  assert.equal(await page.locator('#destination').getAttribute('aria-invalid'), 'true')
  await page.locator('#destination').fill('Tokyo')
  await page.getByLabel('Cargo type').selectOption('Fragile goods')
  await continueButton.click()
  const shipment = page.locator('.context-line')
  assert.deepEqual(await shipment.allTextContents(), ['Air · Oslo → Tokyo', 'Cargo · Fragile goods'])
  const notes = 'Keep upright during loading.'
  await page.locator('[name=message]').fill(notes)
  await page.locator('#origin').fill('Delhi')
  await page.locator('#destination').fill('Hanoi')
  await page.getByRole('button', { name: 'Swap origin and destination' }).click()
  await heroQuote.click()
  assert.deepEqual(await shipment.allTextContents(), ['Air · Hanoi → Delhi', 'Cargo · Fragile goods'])
  await page.locator('.product-card').filter({ hasText: 'Textiles & garments' }).click()
  await page.getByRole('dialog').locator('.btn').click()
  assert.deepEqual(await shipment.allTextContents(), ['Air · Hanoi → Delhi', 'Cargo · Fragile goods'])
  assert.equal(await page.locator('[name=message]').inputValue(), notes)

  const form = page.locator('#enquiry-form')
  const type = form.locator('select[name="type"]')
  const submit = form.locator('button[type="submit"]')
  assert.equal(await type.inputValue(), 'Procurement')
  assert.equal(await form.locator('input[name=requirement]').inputValue(), 'Textiles & garments')
  await submit.click()
  assert.ok(await form.locator('[name=fullName]').evaluate((el) => el.matches(':focus')))
  await form.locator('[aria-invalid="true"]').first().waitFor()
  assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), null)

  const field = (name) => form.locator(`[name="${name}"]`)
  for (const [name, value] of Object.entries(draft)) await field(name).fill(value)
  for (const bad of ['a,b@example.com', 'buyer@-.com', 'a..b@example.com', 'buyer@local']) {
    await field('email').fill(bad)
    await submit.click()
    assert.equal(await field('email').getAttribute('aria-invalid'), 'true')
    assert.ok(await field('email').evaluate((el) => el.matches(':focus')))
    assert.ok(await page.locator('#email-error').isVisible())
    assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), null)
  }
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
  assert.equal(saved[0].route.origin, 'Hanoi')
  assert.equal(saved[0].route.destination, 'Delhi')
  assert.equal(saved[0].cargoType, 'Fragile goods')
  assert.equal(saved[0].productCategory, 'Textiles & garments')
  assert.equal(saved[0].message, draft.message)
  assert.equal(saved[0].requirement, draft.requirement)

  // An invalid second submission must leave existing entries byte-for-byte intact.
  const snapshot = await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries'))
  await page.getByRole('button', { name: 'New enquiry' }).click()
  for (const [name, value] of Object.entries(draft)) await field(name).fill(value)
  await field('email').fill('a,b@example.com')
  await submit.click()
  assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), snapshot)
  await page.reload()
  await page.locator('.local-entries summary').click()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: /Download .* as JSON/ }).click()
  const file = await download
  assert.equal(file.suggestedFilename(), 'neon-enquiry.json')
  let json = ''
  const stream = await file.createReadStream()
  stream.setEncoding('utf8')
  for await (const chunk of stream) json += chunk
  assert.deepEqual(JSON.parse(json), saved[0], 'Downloaded JSON matches stored entry')
  await page.getByRole('button', { name: /Delete saved enquiry/ }).click()
  assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('neon.enquiries')), null)
}

async function checkLinksAndDialogs(page) {
  for (const link of await page.locator('header nav a, footer a, main a[href^="#"]:visible').all()) {
    const hash = await link.getAttribute('href')
    await link.click()
    await page.waitForURL((url) => url.hash === hash)
    await waitForLanding(page, hash.slice(1), null)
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

async function checkDiscovery(page, width) {
  const services = page.locator('.service-card')
  await services.nth(1).focus()
  assert.equal(await services.nth(1).getAttribute('data-active'), 'true')
  if (width > 840) {
    await services.nth(1).evaluate(el => el.blur())
    await services.first().hover()
    assert.equal(await services.first().getAttribute('data-active'), 'true')
    const photo = services.first().locator('.service-photo')
    assert.equal(await photo.evaluate((el) => globalThis.getComputedStyle(el).opacity), '1')
  }

  const filters = page.locator('.product-filters button')
  const categories = page.locator('.product-card')
  const all = await categories.allTextContents()
  assert.equal(all.length, 8)
  const groups = []
  for (const [name, count] of [['Materials', 2], ['Equipment', 3], ['Finished goods', 3]]) {
    const button = page.getByRole('button', { name, exact: true })
    await button.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await categories.count(), count)
    groups.push(...await categories.allTextContents())
  }
  assert.deepEqual(groups.sort(), all.sort(), 'Each category belongs to one group')
  await categories.first().click()
  const dialog = page.getByRole('dialog')
  await dialog.waitFor()
  assert.equal(await dialog.locator('h2').innerText(), 'Textiles & garments')
  assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth))
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  assert.equal(await categories.count(), 3)
  await filters.first().click()
  assert.equal(await categories.count(), 8)

  const stages = page.locator('.chain button')
  assert.equal(await stages.count(), 8)
  assert.equal(await page.locator('.timeline li').count(), 6)
  const records = new Set()
  for (const button of await stages.all()) {
    await button.press('Space')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('.chain [aria-pressed=true]').count(), 1)
    const detail = page.locator('#chain-detail')
    const title = await detail.locator('h3').innerText()
    assert.ok((await button.textContent()).includes(title))
    records.add(await detail.locator('div').innerText())
  }
  assert.equal(records.size, 8, 'Each stage has its own record')
}

async function checkNetwork(page, reduced) {
  assert.match(await page.locator('#network figcaption').innerText(), /illustrative/i)
  await page.locator('[data-party="Buyer"] button').press('Shift+Tab')
  for (const party of ['Buyer', 'Supplier', 'Partnership']) {
    await page.keyboard.press('Tab')
    assert.ok(await page.locator(`[data-party="${party}"] button`).evaluate(el => el.matches(':focus-visible')))
    const trace = page.locator(`[data-trace="${party}"]`)
    const signal = await trace.locator('.route-signal').evaluate(
      (el) => globalThis.getComputedStyle(el).animationName,
    )
    assert.equal(signal, reduced ? 'none' : 'follow-route')
    if (reduced) {
      const point = await trace.locator('.network-point').evaluate(
        (el) => globalThis.getComputedStyle(el).backgroundColor,
      )
      assert.equal(point, 'rgb(255, 107, 21)', 'Focus still highlights a route in reduced motion')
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

const launchOptions = {
  // Restricted desktops can run all renderer tasks in a single test process.
  args: env.PW_SINGLE_PROCESS
    ? ['--single-process', '--no-zygote', '--disable-gpu', '--in-process-gpu']
    : [],
}
const browser = await chromium.launch(launchOptions)
let server
try {
  const target = argv.includes('--offline') ? new URL('../Open-Neon.html', import.meta.url).href : env.BASE_URL
  if (!target) server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  const baseURL = target || server.resolvedUrls.local[0]
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.setDefaultTimeout(10_000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  log('Testing saved enquiries across tabs')
  await checkEnquirySync(page, baseURL, errors)
  log('Testing storage recovery and concurrent changes')
  await checkRecovery(page, baseURL, draft, errors)
  await page.goto('about:blank')
  for (const width of widths) {
    log(`Testing ${width}px`)
    await page.setViewportSize({ width, height: width <= 360 ? 740 : 900 })
    if ([320, 360, 390, 1440].includes(width)) {
      await checkFragments(page, baseURL, width)
      await page.goto('about:blank')
    }
    await page.goto(baseURL)
    await checkLayout(page)
    if (width === 390 || width === 1440) {
      if (baseURL.startsWith('http')) await checkAccessibility(page)
      await checkDiscovery(page, width)
      await checkNetwork(page, true)
      if (width === 390) await checkMobile(page)
      else {
        await checkLinksAndDialogs(page)
        await page.goto('about:blank')
        await page.goto(baseURL)
      }
      await checkRouteSubmission(page)
      await page.goto('about:blank')
      await page.goto(baseURL)
      await page.locator('footer').waitFor()
      await page.evaluate(() => globalThis.document.fonts.ready)
      await checkQuote(page)
    }
    if ([320, 390, 1440].includes(width)) {
      await page.goto('about:blank')
      await page.goto(baseURL)
      await page.locator('footer').waitFor()
      await checkContrast(page, width)
    }
    assert.deepEqual(errors, [], 'Browser errors')
  }
  log('Testing complete desktop landings below the sticky header')
  await checkDesktopLandings(page, baseURL)
  log('Testing navigation across mobile and desktop breakpoints')
  await page.goto('about:blank')
  await page.goto(baseURL)
  await page.locator('footer').waitFor()
  await page.evaluate(() => globalThis.document.fonts.ready)
  await checkMenuResize(page)
  log('Testing header and footer home links')
  await page.goto('about:blank')
  await page.goto(baseURL)
  await page.locator('footer').waitFor()
  await checkLogoTargets(page)
  await page.goto('about:blank')
  log('Testing catalogue dialogs and logistics stages on short and full-height screens')
  for (const [width, height] of [[320, 568], [390, 844], [640, 360], [844, 390], [1440, 900]]) {
    await page.setViewportSize({ width, height })
    await page.goto(baseURL)
    await page.locator('footer').waitFor()
    await page.evaluate(() => globalThis.document.fonts.ready)
    if (width <= 844) await checkCompactControls(page)
    if (width === 320) await checkRapidReopen(page)
    await checkDialogs(page)
    await checkChain(page)
    if (width === 390 || width === 1440) await checkLabels(page)
    assert.equal(await page.evaluate(() => {
      const root = globalThis.document.documentElement
      return root.scrollWidth - root.clientWidth
    }), 0, `Horizontal overflow at ${width}×${height}`)
  }
  log('Testing controlled hero image failures, delays and retries')
  await checkHeroFailures(page, baseURL)
  log('Testing mixed keyboard and pointer previews')
  for (const reducedMotion of ['reduce', 'no-preference']) {
    await page.emulateMedia({ reducedMotion })
    await page.goto('about:blank')
    await page.goto(baseURL)
    await page.locator('footer').waitFor()
    await checkMixedInput(page)
  }
  log('Testing normal motion and history navigation')
  await checkFragments(page, baseURL, 1440)
  await checkNetwork(page, false)
  await page.setViewportSize({ width: 390, height: 844 })
  await checkFragments(page, baseURL, 390)
  assert.deepEqual(errors, [], 'Browser errors')
  // A separate launch keeps touch emulation isolated in single-process Chromium.
  log('Testing touch activation')
  const touchBrowser = await chromium.launch(launchOptions)
  try {
    const touch = await touchBrowser.newPage({
      hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce',
    })
    touch.on('pageerror', (error) => errors.push(error.message))
    touch.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await touch.goto(baseURL)
    await checkTouch(touch)
    assert.deepEqual(errors, [], 'Touch browser errors')
  } finally {
    await touchBrowser.close()
  }
  log('Homepage checks passed.')
} finally {
  await server?.close()
  await browser.close()
}
