
import { test, expect } from '@playwright/test';

test('login field validation shows email error', async ({ page }) => {
  const login = 'test'; // невалидный email
  const password = 'ValidPass123!';

  await page.goto('http://34.141.58.52:8080/#/register');

  await page.locator('#login').fill(login);
  await page.locator('#password input').fill(password);
  await page.locator('#confirm_password input').fill(password);

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(
    page.getByText('This field is email')
  ).toBeVisible();
});

