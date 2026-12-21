import assert from 'node:assert/strict'

export async function checkRecovery(page, baseURL, draft, errors) {
  const key = 'neon.enquiries'
  const broken = '  {invalid  '
  const unsupported = JSON.stringify([{ ...draft, type: 'Import', savedAt: 42 }])
  const newer = JSON.stringify([{
    ...draft, requirement: 'New shipment', type: 'Export', savedAt: '2026-01-01T00:00:00.000Z',
  }])
  const write = (tab, value) => tab.evaluate(([k, data]) => {
    globalThis.localStorage.setItem(k, data)
  }, [key, value])
  const read = () => page.evaluate(k => globalThis.localStorage.getItem(k), key)
  const alert = page.locator('.enquiry-panel [role=alert]')
  const review = page.getByRole('button', { name: 'Review removal' })
  const confirm = page.getByRole('button', { name: 'Confirm removal' })
  const save = page.locator('#enquiry-form [type=submit]')
  const list = page.locator('.local-entries')
  const checkDraft = async () => {
    for (const [name, value] of Object.entries(draft)) {
      assert.equal(await page.locator(`[name="${name}"]`).inputValue(), value)
    }
    assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('unrelated')), 'keep')
  }

  // Fail only this operation and restore the browser API even if the assertion fails.
  async function blocked(method, action) {
    await page.evaluate(name => {
      const storage = globalThis.Storage.prototype
      globalThis.restoreStorage = storage[name]
      storage[name] = () => { throw new Error('Storage blocked') }
    }, method)
    try {
      await action()
    } finally {
      await page.evaluate(name => {
        globalThis.Storage.prototype[name] = globalThis.restoreStorage
        delete globalThis.restoreStorage
      }, method)
    }
  }

  await page.goto(baseURL)
  await page.locator('footer').waitFor()
  assert.equal(await read(), null)
  assert.equal(await alert.count(), 0)
  await page.evaluate(() => globalThis.localStorage.setItem('unrelated', 'keep'))
  await write(page, broken)
  await page.reload()
  for (const [name, value] of Object.entries(draft)) {
    await page.locator(`[name="${name}"]`).fill(value)
  }
  await save.click()
  assert.match(await alert.innerText(), /damaged/i)
  assert.equal(await read(), broken)
  await review.press('Enter')
  await confirm.waitFor()
  assert.match(await alert.innerText(), /all saved Neon enquiries/i)
  await page.getByRole('button', { name: 'Cancel', exact: true }).press('Enter')
  assert.equal(await read(), broken)
  assert.equal(await confirm.count(), 0)
  await checkDraft()

  const other = await page.context().newPage()
  other.on('pageerror', error => errors.push(error.message))
  other.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  try {
    await other.goto(baseURL)
    await review.click()
    await write(other, unsupported)
    await confirm.waitFor({ state: 'hidden' })
    await save.click()
    assert.match(await alert.innerText(), /unsupported format/i)
    assert.equal(await read(), unsupported)
    await review.click()
    await write(other, newer)
    await list.waitFor()
    assert.equal(await confirm.count(), 0)
    assert.equal(await read(), newer)

    // Simulate a changed value before the storage event can reach this tab.
    await write(other, broken)
    await review.click()
    await confirm.evaluate((button, [k, value]) => {
      globalThis.localStorage.setItem(k, value)
      button.click()
    }, [key, newer])
    await list.waitFor()
    assert.equal(await read(), newer)
    await checkDraft()

    await blocked('getItem', () => save.click())
    assert.match(await alert.innerText(), /storage.*unavailable/i)
    assert.equal(await review.count(), 0)
    assert.equal(await list.count(), 0)
    await blocked('setItem', () => save.click())
    assert.match(await alert.innerText(), /could not save/i)
    assert.equal(await read(), newer)
    await checkDraft()

    await write(other, broken)
    await review.click()
    await blocked('getItem', () => confirm.click())
    assert.match(await alert.innerText(), /storage.*unavailable/i)
    assert.equal(await read(), broken)
    await save.click()
    await review.click()
    await blocked('removeItem', () => confirm.click())
    assert.match(await alert.innerText(), /could not remove/i)
    assert.equal(await read(), broken)
    await review.click()
    assert.equal(await read(), broken)
    await confirm.press('Enter')
    await page.locator('.enquiry-panel [role=status]').waitFor()
    assert.equal(await read(), null)
    await checkDraft()
    await save.click()
    await page.locator('.saved').waitFor()
    const saved = JSON.parse(await read())
    assert.equal(saved.length, 1)
    assert.equal(saved[0].message, draft.message)
    await other.locator('.local-entries summary').click()
    await other.getByRole('button', { name: /Delete saved enquiry/ }).click()
    await page.locator('.saved').waitFor({ state: 'hidden' })
    assert.equal(await read(), null)
    assert.equal(await page.evaluate(() => globalThis.localStorage.getItem('unrelated')), 'keep')
    await page.evaluate(() => globalThis.localStorage.removeItem('unrelated'))
  } finally {
    await other.close()
  }
}
