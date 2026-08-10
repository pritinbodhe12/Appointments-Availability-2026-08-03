import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC31 - Verify Login Fails with Invalid Credentials', async ({ page }) => {
  const baseLoginUrl = 'https://o3.openmrs.org/openmrs/spa/login';
  const invalidUsername = 'invaliduser';
  const invalidPassword = 'InvalidPass123';

  const jsErrors: string[] = [];
  page.on('pageerror', (error) => jsErrors.push(error.message));

  const loginPage = new LoginPage(page);

  await loginPage.goto(baseLoginUrl);

  // Expect login to fail with invalid credentials
  let loginFailed = false;
  try {
    await loginPage.login(invalidUsername, invalidPassword);
  } catch (error) {
    if (error instanceof Error && error.message.includes('Login failed')) {
      loginFailed = true;
    } else {
      throw error;
    }
  }

  // Verify login failed as expected
  expect(loginFailed).toBe(true);

  // Verify still on login page
  await expect(page).toHaveURL(/login/i, { timeout: 10000 });

  // Verify error message is displayed
  const errorMessage = page.locator('[class*="error"], [class*="notification"], [role="alert"], :text("invalid username")');
  await expect(errorMessage).toBeVisible({ timeout: 5000 });

  expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
});
