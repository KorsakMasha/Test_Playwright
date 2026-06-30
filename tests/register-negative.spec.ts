
import { test, expect } from '@playwright/test';

test('registration with wrong confirm password', async ({ page }) => {
  const login = `testuser${Date.now()}@mail.com`;
  const password = 'ValidPass123!';
  const wrongPassword = 'WrongPass123!';

  await page.goto('http://34.141.58.52:8080/#/register');

  await page.locator('#login').fill(login);
  await page.locator('#password input').fill(password);
  await page.locator('#confirm_password input').fill(wrongPassword);

  await page.getByRole('button', { name: 'Submit' }).click();

  // Проверка ошибки
await expect(
  page.getByText('Something went wrong').first()
).toBeVisible();
});
