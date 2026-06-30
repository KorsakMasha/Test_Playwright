import { test, expect } from '@playwright/test';

test('successful registration', async ({ page }) => {
  const login = `testuser${Date.now()}@mail.com`;
  const password = 'ValidPass123!';

  await page.goto('http://34.141.58.52:8080/#/register');

  await page.locator('#login').fill(login);
  await page.locator('#password input').fill(password);
  await page.locator('#confirm_password input').fill(password);

  await page.getByRole('button', { name: 'Submit' }).click();

  // проверяем, что был редирект на profile
  await expect(page).toHaveURL(/.*#\/profile/);

  // проверяем наличие Quit
  await expect(page.getByText('Quit')).toBeVisible();

  // проверяем наличие "No records found"
  await expect(page.getByText('No records found')).toBeVisible();
});
