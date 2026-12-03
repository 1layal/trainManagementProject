const { test, expect } = require('@playwright/test');

const pages = [
  '/Schedule.html',
  '/dashboard.html',
  '/manage_trains.html',
  '/bookTicket.html',
  '/add_train.html'
];

test.describe('Train Reservation System - Functional Tests', () => {
  for (const path of pages) {
    test(`Page ${path} loads successfully`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response.status()).toBe(200);
      await expect(page.locator('body')).not.toBeEmpty();
    });
  }
});

test('Add Train page contains a form', async ({ page }) => {
  await page.goto('/add_train.html');

  await expect(page.locator('form').first()).toBeVisible();
});

test('Schedule page loads within 5 seconds', async ({ page }) => {
  await page.goto('/schedule.html');

  const loadTime = await page.evaluate(() => {
    return performance.getEntriesByType('navigation')[0]
      .domContentLoadedEventEnd;
  });

  console.log(`Schedule page load time: ${loadTime} ms`);

  expect(loadTime).toBeLessThan(5000);
});
