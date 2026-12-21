import assert from 'node:assert/strict'

export async function checkLogoTargets(page) {
  for (const [width, markWidth] of [[320, 27], [360, 31], [390, 31], [1440, 40]]) {
    await page.setViewportSize({ width, height: width < 400 ? 740 : 900 })
    await page.evaluate(() => globalThis.document.fonts.ready)
    const header = await page.locator('header').boundingBox()
    assert.equal(header.height, width === 1440 ? 80 : 64)
    for (const region of ['header', 'footer']) {
      const container = page.locator(region)
      const home = container.getByRole('link', { name: 'Neon home' })
      if (region === 'header') {
        await page.locator('.skip-link').press('Tab')
      } else {
        await container.evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
        await container.locator('.text-link').press('Shift+Tab')
      }
      const target = await home.boundingBox()
      const mark = await home.locator('img').boundingBox()
      const action = await container.getByRole('button', { name: 'Business enquiry' }).boundingBox()
      assert.ok(target.height >= 44, `${region} home target at ${width}px is ${target.height}px tall`)
      assert.equal(mark.width, markWidth)
      assert.equal(mark.x, target.x)
      assert.equal(mark.x, (await container.locator('.shell').boundingBox()).x)
      assert.ok(Math.abs(mark.y + mark.height / 2 - target.y - target.height / 2) < 1)
      if (region === 'header') {
        assert.equal(target.y + target.height / 2, header.height / 2)
        assert.ok(target.x + target.width < action.x)
      } else {
        const intro = await container.locator('.footer-links p').boundingBox()
        assert.ok(target.y + target.height < intro.y && intro.y < action.y)
      }
      assert.ok(await home.evaluate(el => {
        const box = el.getBoundingClientRect()
        const style = globalThis.getComputedStyle(el)
        return el.matches(':focus-visible') && style.outlineWidth !== '0px' &&
          [box.top + 1, box.bottom - 1].every(y =>
            el.contains(globalThis.document.elementFromPoint(box.x + box.width / 2, y)),
          )
      }), 'Logo must show keyboard focus and accept input across its height')
      await page.keyboard.press('Enter')
      await page.waitForURL(url => url.hash === '#home')
      assert.equal(await page.evaluate(() => globalThis.scrollY), 0)
    }
    assert.ok(await page.evaluate(() => globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth))
  }
}
