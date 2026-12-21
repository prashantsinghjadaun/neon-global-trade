import assert from 'node:assert/strict'

const parties = ['Buyer', 'Supplier', 'Partnership']
const option = (page, party) => page.locator(`[data-party="${party}"] button`)

async function keyboardFocus(button) {
  const visible = await button.evaluate((el) =>
    el.matches(':focus-visible') && globalThis.getComputedStyle(el).outlineWidth !== '0px',
  )
  assert.ok(visible, 'Keyboard focus should stay visible')
}

// Sample the actual photo and label styles after any cross-fade has settled.
async function styles(elements, property) {
  return elements.evaluateAll(async (nodes, key) => {
    const transitions = nodes.flatMap((node) => node.getAnimations())
    await Promise.all(transitions.map((effect) => effect.finished))
    return nodes.map((node) => globalThis.getComputedStyle(node)[key])
  }, property)
}

export async function checkMixedInput(page) {
  const services = page.locator('.service-card')
  const air = services.filter({ hasText: 'Air freight' })
  const land = services.filter({ hasText: 'Land transportation' })
  const dialog = page.getByRole('dialog')

  async function preview(expected) {
    const opacity = await styles(services.locator('.service-photo'), 'opacity')
    assert.deepEqual(opacity.filter((value) => value !== '0'), ['1'], 'One visible preview')
    assert.equal(await expected.getAttribute('data-active'), 'true', 'Preview must match activation')
    assert.deepEqual(await styles(expected.locator('.service-photo'), 'opacity'), ['1'])
  }

  await services.first().press('Tab')
  await land.hover()
  await keyboardFocus(air)
  await preview(air)
  await page.keyboard.press('Enter')
  assert.equal(await dialog.locator('h2').innerText(), 'Air freight')
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await keyboardFocus(air)
  await preview(air)

  await land.click()
  assert.equal(await dialog.locator('h2').innerText(), 'Land transportation')
  await dialog.locator('.close-dialog').click()
  await dialog.waitFor({ state: 'hidden' })
  assert.ok(await land.evaluate((el) => el.matches(':focus')))
  await services.first().hover()
  await preview(services.first())

  const traces = await page.locator('[data-trace]').evaluateAll((els) => els.map((el) => el.dataset.trace))
  async function highlight(expected) {
    const points = page.locator('[data-trace] .network-point')
    const colours = await styles(points, 'backgroundColor')
    const active = traces.filter((_, i) => colours[i] === 'rgb(255, 107, 21)')
    assert.deepEqual(active, [expected], 'Exactly one trade route should be highlighted')
  }

  const supplier = option(page, 'Supplier')
  await supplier.press('Shift+Tab')
  await supplier.hover()
  await keyboardFocus(option(page, 'Buyer'))
  await highlight('Buyer')
  await page.keyboard.press('Enter')
  const type = page.locator('[name=type]')
  assert.equal(await type.inputValue(), 'Buyer')
  for (const party of parties.slice(1)) {
    const button = option(page, party)
    await button.hover()
    await highlight(party)
    await button.click()
    assert.equal(await type.inputValue(), party)
  }
}

export async function checkTouch(page) {
  await page.locator('.service-card').filter({ hasText: 'Land transportation' }).tap()
  const dialog = page.getByRole('dialog')
  assert.equal(await dialog.locator('h2').innerText(), 'Land transportation')
  await dialog.locator('.close-dialog').tap()
  await dialog.waitFor({ state: 'hidden' })
  for (const party of parties) {
    await option(page, party).tap()
    assert.equal(await page.locator('[name=type]').inputValue(), party)
  }
}
