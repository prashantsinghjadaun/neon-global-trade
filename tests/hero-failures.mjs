import assert from 'node:assert/strict'

// Keep the two deliberately aborted requests out of the ordinary-use console checks.
export async function checkHeroFailures(page, baseURL) {
  const probe = await page.context().newPage()
  probe.setDefaultTimeout(5000)
  const expected = new Set()
  const errors = []
  probe.on('pageerror', error => errors.push(error.message))
  probe.on('console', message => {
    if (message.type() !== 'error') return
    if (message.text() === 'Failed to load resource: net::ERR_FAILED' &&
      expected.delete(message.location().url)) return
    errors.push(message.text())
  })

  const hero = probe.locator('.hero')
  const photos = hero.locator('.freight-photos')
  const next = hero.getByRole('button', { name: 'Next slide' })
  const previous = hero.getByRole('button', { name: 'Previous slide' })
  const retry = hero.getByRole('button', { name: /retry.*photo/i })
  async function ready(image) {
    const selected = photos.locator(`img.${image}[aria-hidden=false]`)
    await selected.evaluate(el => el.decode())
    assert.equal(await photos.getByRole('img').count(), 1)
    assert.match(await selected.getAttribute('alt'), { sea: /ship/, air: /plane/, land: /truck/ }[image])
  }
  async function open(width, reducedMotion) {
    await probe.setViewportSize({ width, height: 844 })
    await probe.emulateMedia({ reducedMotion })
    await probe.goto(baseURL)
    await ready('sea')
    await probe.evaluate(() => globalThis.document.fonts.ready)
    return (await hero.boundingBox()).height
  }
  async function fail(image, name, service) {
    await probe.route(`**/${image}.webp`, route => {
      expected.add(route.request().url())
      return route.abort('failed')
    }, { times: 1 })
    const height = image === 'air' ? await open(390, 'reduce') : await open(320, 'no-preference')
    await (image === 'air' ? next : previous).click()
    await retry.waitFor()
    // Motion can move the text, but fading it against white loses contrast.
    const opaque = await hero.locator('.slide-copy').evaluate(el =>
      el.getAnimations({ subtree: true }).every(animation =>
        animation.effect.getKeyframes().every(frame => frame.opacity === undefined || Number(frame.opacity) === 1),
      ),
    )
    assert.ok(opaque, 'Keep hero text at full opacity during transport changes')
    assert.ok(await probe.getByRole('radio', { name }).isChecked())
    assert.equal(await photos.getByRole('img').count(), 0)
    assert.equal(await photos.getByRole('status').innerText(), service + ' photo unavailable.')
    assert.equal((await hero.boundingBox()).height, height)
    const box = await retry.boundingBox()
    assert.ok(box.y + box.height <= (await hero.locator('.slide-controls').boundingBox()).y)
    await hero.locator('#request-quote').click()
    assert.equal(await probe.locator('[name=requirement]').inputValue(), service)
    await retry.press('Enter')
    await ready(image)
    assert.equal(await retry.count(), 0)
    assert.ok(await next.evaluate(el => el.matches(':focus-visible')), 'Keep keyboard focus after retry')
    assert.equal((await hero.boundingBox()).height, height)
  }

  let release
  const gate = new Promise(resolve => { release = resolve })
  try {
    await fail('air', 'Air', 'Air freight')
    await fail('land', 'Land', 'Land transportation')
    // Delay Air past several later selections. The late response may only fill its own slot.
    await probe.route('**/air.webp', async route => {
      await gate
      await route.fulfill({ path: 'public/images/air.webp' })
    }, { times: 1 })
    const height = await open(390, 'no-preference')
    const pending = probe.waitForRequest('**/air.webp')
    await next.click()
    await pending
    assert.equal(await photos.locator('img.sea').evaluate(el => globalThis.getComputedStyle(el).opacity), '1')
    assert.ok(await probe.getByRole('radio', { name: 'Air' }).isChecked())
    await next.click()
    await ready('land')
    await next.click()
    await ready('sea')
    await previous.click()
    await ready('land')
    release()
    await photos.locator('img.air').evaluate(el => el.decode())
    await ready('land')
    assert.ok(await probe.getByRole('radio', { name: 'Land' }).isChecked())
    assert.equal((await hero.boundingBox()).height, height)
    assert.deepEqual([...expected], [], 'Only the injected request failures should be logged')
    assert.deepEqual(errors, [], 'Unexpected hero test browser errors')
  } finally {
    release()
    await probe.close()
  }
}
