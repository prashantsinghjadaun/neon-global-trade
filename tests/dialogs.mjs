import assert from 'node:assert/strict'

export async function checkDialogs(page) {
  const dialog = page.getByRole('dialog')
  const close = dialog.getByRole('button', { name: 'Close details' })
  for (const trigger of [page.locator('.service-card').nth(3), page.locator('.product-card').first()]) {
    await trigger.press('Enter')
    await close.waitFor()
    assert.ok(await dialog.evaluate(el => el.matches(':modal')))
    assert.equal(await page.locator('body').evaluate(el => globalThis.getComputedStyle(el).overflow), 'hidden')
    const start = await page.evaluate(() => globalThis.scrollY)
    const travel = await dialog.evaluate(el => el.scrollHeight - el.clientHeight)
    const { width, height } = page.viewportSize()
    if (height <= 568) assert.ok(travel > 0, 'Exercise actual internal scrolling')
    for (const y of [0, travel / 2, travel]) {
      await dialog.evaluate((el, y) => { el.scrollTop = y }, y)
      const box = await close.boundingBox()
      const frame = await dialog.boundingBox()
      assert.ok(box.width >= 44 && box.height >= 44)
      assert.ok(box.x >= 0 && box.x + box.width <= width)
      assert.ok(
        box.y >= frame.y && box.y + box.height <= Math.min(height, frame.y + frame.height),
        `Close at y=${box.y} outside dialog at ${width}×${height} after scrolling ${y}px`,
      )
      assert.ok(await close.evaluate(el => {
        const rect = el.getBoundingClientRect()
        return el.contains(globalThis.document.elementFromPoint(rect.x + 22, rect.y + 22))
      }), 'Close must be reachable without scrolling')
    }
    const action = await dialog.locator('.btn').boundingBox()
    assert.ok(action.y + action.height <= height && action.y >= (await close.boundingBox()).y + 44)
    assert.equal(await page.evaluate(() => globalThis.scrollY), start)

    for (const dismiss of ['button', 'Escape', 'backdrop']) {
      if (dismiss !== 'button') {
        await trigger.click()
        await close.waitFor()
        assert.equal(await dialog.evaluate(el => el.scrollTop), 0)
      }
      if (dismiss === 'button') await close.click()
      if (dismiss === 'Escape') await page.keyboard.press('Escape')
      if (dismiss === 'backdrop') await page.mouse.click(2, 2)
      await dialog.waitFor({ state: 'hidden' })
      assert.ok(await trigger.evaluate(el => el.matches(':focus')), `Focus after ${dismiss}`)
    }
  }
}

// A native close event is queued. The next activation may arrive before it is delivered.
export async function checkRapidReopen(page) {
  const warehouse = page.locator('.service-card').nth(3)
  const product = page.locator('.product-card').first()
  for (const [trigger, expected] of [
    [product, 'Agricultural products'],
    [warehouse, 'Warehousing & distribution'],
  ]) {
    await warehouse.press('Enter')
    await page.locator('dialog[open] #detail-title').waitFor()
    const result = await trigger.evaluate(async next => {
      const dialog = globalThis.document.querySelector('dialog')
      dialog.scrollTop = dialog.scrollHeight
      const closed = new Promise(resolve => dialog.addEventListener('close', resolve, { once: true }))
      dialog.querySelector('.close-dialog').click()
      next.focus()
      next.click()
      await closed
      await new Promise(resolve => globalThis.requestAnimationFrame(resolve))
      return {
        modal: dialog.matches(':modal'),
        title: dialog.querySelector('h2')?.textContent,
        top: dialog.scrollTop,
        scrollable: dialog.scrollHeight > dialog.clientHeight,
      }
    })
    assert.deepEqual(result, { modal: true, title: expected, top: 0, scrollable: true })
    await page.keyboard.press('Escape')
    await page.locator('dialog #detail-title').waitFor({ state: 'detached' })
    assert.ok(await trigger.evaluate(el => el.matches(':focus')))
  }
}
