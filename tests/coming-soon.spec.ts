import { test, expect } from '@playwright/test'

test('coming-soon page renders the site name and domain', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Focus on Free US/i })).toBeVisible()
  await expect(page.getByText('focusonfree.us')).toBeVisible()
  await expect(page.getByText(/coming soon/i).first()).toBeVisible()
})
