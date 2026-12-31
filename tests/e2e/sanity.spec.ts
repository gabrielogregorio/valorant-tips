import { test, expect } from '@playwright/test';

test('a home responde e tem o título do site', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle(/Valorant Tips/i);
});
