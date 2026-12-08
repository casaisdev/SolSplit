import { test, expect } from '@playwright/test'

test('home page loads without console errors and shows Connect Wallet', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(err.message))

  const response = await page.goto('/')
  expect(response?.ok()).toBeTruthy()

  await expect(page.getByRole('button', { name: /connect wallet/i }).first()).toBeVisible()
  await page.waitForLoadState('networkidle').catch(() => {})

  expect(errors, errors.join('\n')).toEqual([])
})
