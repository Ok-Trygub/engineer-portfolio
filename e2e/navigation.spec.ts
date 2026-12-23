import { expect, test } from '@playwright/test';

test('should open a project at the top and restore the position on back', async ({ page }) => {
  await page.goto('/');

  const card = page.locator('#projects').getByRole('link', { name: /Bookings CMS/ });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toBeInViewport();
  await card.click();

  await expect(page).toHaveURL('/projects/bookings-cms');
  await expect(page.getByRole('heading', { level: 1, name: /Bookings CMS/ })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goBack();

  await expect(card).toBeInViewport();
});

test('should return to the projects section without a full page load', async ({ page }) => {
  await page.goto('/projects/darts');
  await page.evaluate(() => document.body.setAttribute('data-same-document', ''));

  await page.getByRole('link', { name: 'Back to Selected projects' }).click();

  await expect(page).toHaveURL('/#projects');
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport();
  await expect(page.locator('body')).toHaveAttribute('data-same-document', '');
});

test('should highlight the section opened from the sidebar', async ({ page }) => {
  await page.goto('/');

  const link = page.getByRole('navigation').getByRole('link', { name: 'Skills' });
  await link.click();

  await expect(page.getByRole('heading', { level: 2, name: 'Skills' })).toBeInViewport();
  await expect(link).toHaveAttribute('aria-current', 'true');
});

test('should scroll again when the same section is opened twice', async ({ page }) => {
  await page.goto('/#skills');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

  const heading = page.getByRole('heading', { level: 2, name: 'Skills' });
  await expect(heading).not.toBeInViewport();
  await page.getByRole('navigation').getByRole('link', { name: 'Skills' }).click();

  await expect(heading).toBeInViewport();
});
