import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 800 } });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('complementary', { name: 'Sidebar' })).toBeInViewport();
});

test('should keep keyboard focus out of the page while the menu is open', async ({ page }) => {
  await expect(page.locator('main')).toHaveAttribute('inert');

  await page.getByRole('link', { name: 'Download CV' }).focus();
  await page.keyboard.press('Tab');

  await expect(page.locator('main :focus')).toHaveCount(0);
});

test('should close on Escape and return focus to the button', async ({ page }) => {
  await page.keyboard.press('Escape');

  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert');
});

test('should close and scroll to the chosen section', async ({ page }) => {
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();

  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeInViewport();
});
