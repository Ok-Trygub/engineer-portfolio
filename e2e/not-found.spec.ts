import { expect, test } from '@playwright/test';

for (const path of ['/unknown', '/projects/unknown']) {
  test(`should answer ${path} with 404 and a way home`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible();

    await page.getByRole('link', { name: 'Back to home' }).click();
    await expect(page).toHaveURL('/');
  });
}
