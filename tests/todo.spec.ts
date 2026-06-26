import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});

test('menambah satu item todo', async ({ page }) => {

  const input = page.getByPlaceholder(
    'What needs to be done?'
  );

  await input.fill('Belajar Playwright');
  await input.press('Enter');

  await expect(
page.getByText('Belajar Playwright')
).toBeVisible();

});

test('menandai item selesai', async ({ page }) => {

  const input = page.getByPlaceholder(
    'What needs to be done?'
  );

  await input.fill('Kerjakan jobsheet');
  await input.press('Enter');

  // Ambil checkbox pertama
  const checkbox = page.locator('.toggle').first();

  await checkbox.check();

  await expect(
    page.locator('.todo-list li')
  ).toHaveClass(/completed/);

});
test('menghapus item todo', async ({ page }) => {

  const input = page.getByPlaceholder(
    'What needs to be done?'
  );

  await input.fill('Belajar Playwright');

  await input.press('Enter');

  await page.getByText(
    'Belajar Playwright'
  ).hover();

  await page.locator('.destroy')
  .click();

  await expect(
    page.getByText('Belajar Playwright')
  ).not.toBeVisible();

});