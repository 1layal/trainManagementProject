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
test('Admin can view Add Train form', async ({ page }) => {
  await page.goto('/index.html');
  await page.fill('input[type="email"]', process.env.ADMIN_EMAIL);
  await page.fill('input[type="password"]', process.env.ADMIN_PASSWORD);
  await page.click('button[type="submit"]');

  // Wait for login redirect to finish (e.g., dashboard.html)
  await page.waitForURL('**/dashboard.html', { timeout: 10000 });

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
