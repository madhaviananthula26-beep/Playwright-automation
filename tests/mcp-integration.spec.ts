import { test, expect } from '@playwright/test'
import { MCPClient } from './mcpClient'

const mcpPort = process.env.MCP_PORT ? Number(process.env.MCP_PORT) : 4000
const mcpUrl = `ws://localhost:${mcpPort}/mcp`

test.describe('MCP-driven input test', () => {
  let mcp: MCPClient

  test.beforeAll(async () => {
    mcp = new MCPClient(mcpUrl)
    try {
      await mcp.connect()
      mcp.send({ type: 'test:start', test: 'mcp-driven input' })
    } catch (e) {
      // if MCP unavailable, continue silently
      console.warn('MCP connect failed:', e.message)
    }
  })

  test.afterAll(async () => {
    try {
      mcp.send({ type: 'test:done' })
      mcp.close()
    } catch (e) {}
  })

  test('type and verify movie name', async ({ page }) => {
    await page.goto('https://qaplayground.com/practice/input-fields')
    try { mcp.send({ type: 'navigate', url: page.url() }) } catch (e) {}

    const input = page.locator('[data-testid="input-movie-name"]')
    await input.fill('Inception')
    try { mcp.send({ type: 'action', action: 'filled', value: 'Inception' }) } catch (e) {}

    const val = await input.inputValue()
    try { mcp.send({ type: 'assert', received: val }) } catch (e) {}

    expect(val).toBe('Inception')
  })
})
