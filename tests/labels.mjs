import assert from 'node:assert/strict'

const labels = {
  fullName: 'Full name',
  company: 'Company name',
  email: 'Business email',
  country: 'Country',
  type: 'Enquiry type',
  requirement: 'Product or service',
  message: 'Message',
}

export async function checkLabels(page) {
  const form = page.locator('#enquiry-form')
  await form.waitFor()
  const submit = form.locator('[type=submit]')
  const session = await page.context().newCDPSession(page)
  const { root } = await session.send('DOM.getDocument')

  // Read Chromium's computed name and description separately, including for the textarea.
  async function checkField(key, error = '') {
    const { nodeId } = await session.send('DOM.querySelector', {
      nodeId: root.nodeId,
      selector: `#enquiry-form [name="${key}"]`,
    })
    const { nodes } = await session.send('Accessibility.getPartialAXTree', {
      nodeId,
      fetchRelatives: false,
    })
    const [node] = nodes
    assert.equal(node.name.value, labels[key], `${key} must keep its accessible name`)
    assert.equal(node.description?.value ?? '', error, `${key} error description`)
    const invalid = node.properties.find((prop) => prop.name === 'invalid')
    assert.equal(invalid?.value.value === 'true', !!error, `${key} invalid state`)
  }

  try {
    for (const key of Object.keys(labels)) await checkField(key)
    await submit.press('Enter')
    assert.equal(await form.locator(':focus').getAttribute('name'), 'fullName')
    for (const key of Object.keys(labels)) {
      await checkField(key, key === 'type' ? '' : 'This field is required.')
    }

    // Use the tab order from the first error to the submit button, retaining the default type.
    const values = [
      'Sample Buyer', 'Test Co', 'buyer@example', 'India', '', 'Label test', 'Test shipment details',
    ]
    for (const value of values) {
      if (value) await page.keyboard.type(value)
      await page.keyboard.press('Tab')
    }
    assert.ok(await submit.evaluate((el) => el.matches(':focus')))
    await page.keyboard.press('Enter')
    assert.equal(await form.locator(':focus').getAttribute('name'), 'email')
    await checkField('email', 'Enter a valid email, such as name@company.com.')
    await page.keyboard.press('End')
    await page.keyboard.type('.com')
    for (const key of Object.keys(labels)) await checkField(key)
    assert.equal(await form.locator('.error').count(), 0)
    await page.keyboard.press('Enter')
    await page.locator('.saved').waitFor()
    await page.locator('.local-entries summary').press('Enter')
    await page.getByRole('button', { name: 'Delete saved enquiry for Label test' }).press('Enter')
    await page.locator('.saved').waitFor({ state: 'detached' })
  } finally {
    await session.detach()
  }
}
