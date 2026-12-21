import assert from 'node:assert/strict'

// Chromium returns the opaque sRGB colours used by these controls as rgb(r, g, b).
function luminance(color) {
  const channels = color.match(/[\d.]+/g).map(Number)
  assert.equal(channels.length, 3, `Expected an opaque colour, received ${color}`)
  const [r, g, b] = channels.map((value) => {
    const c = value / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export async function checkContrast(page, width) {
  const failures = []
  async function check(selector, surface, property = 'borderBottomColor', pseudo = null) {
    const [foreground, background, visible] = await page.locator(selector).evaluate(
      (control, { surface, property, pseudo }) => {
        const style = globalThis.getComputedStyle(control, pseudo)
        const adjacent = globalThis.getComputedStyle(globalThis.document.querySelector(surface))
        const visible =
          control.getClientRects().length > 0 &&
          style.display !== 'none' &&
          (property !== 'outlineColor' || style.outlineWidth !== '0px') &&
          (property !== 'borderBottomColor' || style.borderBottomWidth !== '0px') &&
          (!pseudo || style.transform === 'none' || new globalThis.DOMMatrix(style.transform).a !== 0)
        return [style[property], adjacent.backgroundColor, visible]
      },
      { surface, property, pseudo },
    )
    const [high, low] = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
    const ratio = (high + 0.05) / (low + 0.05)
    if (!visible || ratio < 3) failures.push([selector, surface, visible ? ratio.toFixed(2) : 'hidden'])
  }

  await page.mouse.move(1, 1)
  if (width < 960) await page.locator('.menu-toggle').click()
  await check('header nav [aria-current]', '.topbar', 'backgroundColor', '::after')
  if (width < 960) await page.keyboard.press('Escape')

  const route = '.route-band'
  const origin = '.origin .control'
  const mode = '.route-top label:has(:checked)'
  for (const field of [origin, '.destination .control', '.cargo', '.swap']) {
    await check(field, route)
    await check(field, field)
  }
  await page.locator(origin).hover()
  await check(origin, route)
  await page.mouse.move(1, 1)
  await check(mode, route, 'backgroundColor', '::after')
  await page.locator('.route-top input:checked').press('ArrowRight')
  await check(mode, route, 'outlineColor')
  await page.keyboard.press('Tab')
  await check(origin, route, 'outlineColor')
  await page.keyboard.press('Enter')
  await check(origin, route)
  const filter = '.product-filters button[aria-pressed=true]'
  await check(filter, '#products')
  if (width < 640) await check(filter, filter)
  await page.locator('.product-filters button').first().press('Tab')
  await check('.product-filters :focus-visible', '#products', 'outlineColor')
  const shortcut = '.shortcuts button[aria-pressed=true]'
  await check(shortcut, '#contact')
  if (width < 640) {
    await check(shortcut, shortcut)
    await check('.shortcuts button[aria-pressed=false]:last-child', '#contact')
  }
  const form = '.enquiry-panel'
  for (const name of ['fullName', 'type', 'message']) await check(`[name="${name}"]`, form)
  await page.locator('[name=fullName]').hover()
  await check('[name=fullName]', form)
  await page.mouse.move(1, 1)
  await page.locator('[name=fullName]').press('Tab')
  await check('[name=company]', form, 'outlineColor')
  await page.locator('#enquiry-form [type=submit]').press('Enter')
  await check('[name=fullName]', form)
  assert.deepEqual(failures, [], `Controls need visible 3:1 contrast at ${width}px`)
}
