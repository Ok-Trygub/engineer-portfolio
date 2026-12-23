import { expect, test } from '@playwright/test';

test('should show the profile and every section', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('region', { name: /developer\.ts/ })).toContainText('Oksana Trygub');

  for (const name of ['What I Do', 'Skills', 'Selected projects', 'Get In Touch']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeAttached();
  }
});

test('should serve the CV', async ({ page, request }) => {
  await page.goto('/');

  const href = await page.getByRole('link', { name: 'Download CV' }).getAttribute('href');
  const response = await request.get(href ?? '');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
});
