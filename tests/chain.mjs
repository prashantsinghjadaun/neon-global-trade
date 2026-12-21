import assert from 'node:assert/strict'

const stages = [
  ['Product sourcing', 'Define the materials', 'Product specification'],
  ['Supplier coordination', 'Verify sample approval', 'Supplier quotation'],
  ['Purchase management', 'Confirm quantities', 'Purchase order'],
  ['Export documentation', 'Match the description', 'Commercial invoice'],
  ['Customs coordination', 'Review classification', 'Customs declaration'],
  ['International shipping', 'Confirm the route', 'Booking confirmation'],
  ['Warehousing', 'Count incoming goods', 'Warehouse receipt'],
  ['Final delivery coordination', 'Agree on a delivery slot', 'Proof of delivery'],
]

export async function checkChain(page) {
  const buttons = page.locator('.chain button')
  const detail = page.locator('#chain-detail')
  const jump = page.locator('.chain a:visible')
  const { width, height } = page.viewportSize()
  const positions = () => page.locator('.chain-node').evaluateAll(nodes => nodes.map(node => {
    const { x, y } = node.getBoundingClientRect()
    return [x, Math.round(y + globalThis.scrollY)]
  }))
  await page.locator('#operations').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
  const initial = await positions()
  assert.equal(await buttons.count(), stages.length)
  assert.equal(await detail.getAttribute('aria-live'), 'polite')
  const header = (await page.locator('header').boundingBox()).height

  for (const [i, [title, work, record]] of stages.entries()) {
    const button = buttons.nth(i)
    await button.focus()
    const before = await page.evaluate(() => globalThis.scrollY)
    await page.keyboard.press('Space')
    assert.equal(await page.evaluate(() => globalThis.scrollY), before, 'Only explicit jumps should scroll')
    assert.ok(await button.evaluate(el => el.matches(':focus')))
    assert.deepEqual(await positions(), initial)
    assert.equal(await button.getAttribute('aria-controls'), 'chain-detail')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('.chain [aria-pressed=true]').count(), 1)
    assert.equal(await detail.locator('h3').innerText(), title)
    assert.ok((await detail.locator('p').innerText()).startsWith(work))
    assert.ok((await detail.locator('div').innerText()).endsWith(record))

    if (width === 1440) {
      assert.equal(await jump.count(), 0)
      continue
    }
    assert.equal(await jump.count(), 1, 'Expose a shortcut to the selected stage details')
    assert.equal(await jump.getAttribute('href'), '#chain-detail')
    assert.ok((await jump.getAttribute('aria-label')).includes(title))
    if (i === 1) {
      const link = await jump.boundingBox()
      assert.ok(link.y >= header && link.y + link.height <= height, 'Stage two shortcut within viewport')
    }
    await page.keyboard.press('Tab')
    assert.ok(await jump.evaluate(el => el.matches(':focus-visible')))
    await page.keyboard.press('Enter')
    assert.ok(await detail.evaluate(el => el.matches(':focus')))
    const box = await detail.boundingBox()
    assert.ok(box.y >= header - 1 && box.y + box.height <= height + 1)
    await page.locator('#operations').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
  }
}
