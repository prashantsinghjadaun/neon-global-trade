import assert from 'node:assert/strict'

export async function checkMenuResize(page) {
  const toggle = page.locator('.menu-toggle')
  const menu = page.locator('#primary')
  const products = menu.locator('a[href="#products"]')
  const resize = async (width) => {
    await page.setViewportSize({ width, height: 844 })
    // Let the media-query change and its React update reach the next paint.
    await page.evaluate(() => new Promise(resolve => {
      globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(resolve))
    }))
  }

  await resize(390)
  for (const [desktop, mobile] of [[1280, 390], [960, 959]]) {
    await toggle.press('Enter')
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
    assert.ok(await menu.isVisible())
    await resize(desktop)
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false', 'Desktop resets the disclosure')
    assert.equal(await menu.locator('a[aria-current]:focus-visible').count(), 1)
    await products.focus()
    await resize(mobile)
    assert.ok(await menu.isHidden())
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    assert.ok(await toggle.evaluate(el => el.matches(':focus-visible')))
  }

  // Already focused links stay available on desktop. Unrelated focus stays put.
  await toggle.press('Space')
  await products.focus()
  await resize(1280)
  assert.ok(await products.evaluate(el => el.matches(':focus')))
  const action = page.locator('.header-action')
  await action.focus()
  await resize(390)
  assert.ok(await action.evaluate(el => el.matches(':focus')))
  assert.ok(await menu.isHidden())

  await toggle.press('Enter')
  await products.press('Escape')
  assert.ok(await menu.isHidden())
  assert.ok(await toggle.evaluate(el => el.matches(':focus-visible')))
  await page.keyboard.press('Enter')
  await products.press('Enter')
  await page.waitForURL(url => url.hash === '#products')
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
  assert.ok(await menu.isHidden())
  assert.ok(await page.locator('header').evaluate(el => el.getBoundingClientRect().top === 0))
}
