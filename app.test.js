const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('./app')

async function startTestServer() {
  const server = app.listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  const { port } = server.address()
  return { server, baseUrl: `http://127.0.0.1:${port}` }
}

test('health endpoint reports service availability', async () => {
  const { server, baseUrl } = await startTestServer()
  try {
    const response = await fetch(`${baseUrl}/`)
    assert.equal(response.status, 200)
    assert.equal((await response.json()).status, 'online')
  } finally {
    server.close()
  }
})

test('confessions can be created and retrieved', async () => {
  const { server, baseUrl } = await startTestServer()
  try {
    const createResponse = await fetch(`${baseUrl}/api/confessions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'I refactored before shipping.', author: 'Aisha' })
    })

    assert.equal(createResponse.status, 201)
    const createdPayload = await createResponse.json()
    assert.equal(createdPayload.success, true)
    assert.equal(createdPayload.data.submittedBy, 'Aisha')

    const listResponse = await fetch(`${baseUrl}/api/confessions`)
    assert.equal(listResponse.status, 200)
    const listPayload = await listResponse.json()
    assert.equal(listPayload.success, true)
    assert.ok(listPayload.count >= 1)
    assert.ok(listPayload.data.some(record => record.confessionText === 'I refactored before shipping.'))
  } finally {
    server.close()
  }
})

test('invalid confession text is rejected before persistence', async () => {
  const { server, baseUrl } = await startTestServer()
  try {
    const response = await fetch(`${baseUrl}/api/confessions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: '   ' })
    })

    assert.equal(response.status, 400)
    const payload = await response.json()
    assert.equal(payload.success, false)
  } finally {
    server.close()
  }
})

