import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly continueButton: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page
      .locator('input[name="username"], input#username, input[placeholder*="username" i], [aria-label="Username"]')
      .first();
    this.passwordInput = page.locator('input[name="password"], input#password, input[type="password"], [aria-label="Password"]').first();
    this.continueButton = page.getByRole('button', { name: /continue/i }).first();
    this.loginButton = page.getByRole('button', { name: /log ?in|sign ?in/i }).first();
  }

  async goto(loginUrl: string): Promise<void> {
    await this.page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await this.page.locator('text=/loading/i').first().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
    await expect(this.usernameInput).toBeVisible({ timeout: 30000 });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);

    if (await this.continueButton.isVisible().catch(() => false)) {
      await this.usernameInput.press('Enter');
      if (await this.continueButton.isVisible().catch(() => false)) {
        await this.continueButton.click();
      }
    }

    await expect(this.passwordInput).toBeVisible({ timeout: 30000 });
    await this.passwordInput.fill(password);

    // Some OpenMRS environments require a location selection before login.
    const locationSelect = this.page.locator('select, [role="combobox"]').first();
    if (await locationSelect.isVisible().catch(() => false)) {
      const tagName = await locationSelect.evaluate((el) => el.tagName.toLowerCase());
      if (tagName === 'select') {
        const optionCount = await locationSelect.locator('option').count();
        if (optionCount > 1) {
          await locationSelect.selectOption({ index: 1 });
        }
      }
    }

    await expect(this.loginButton).toBeVisible({ timeout: 30000 });
    await this.passwordInput.press('Enter');
    if (await this.loginButton.isVisible().catch(() => false)) {
      await this.loginButton.click();
    }

    const landingUrlRegex = /openmrs\/spa\/(home|patient|chart|appointments)/i;
    const invalidCredentialsAlert = this.page.getByText(/invalid username or password/i).first();

    await Promise.race([
      this.page.waitForURL(landingUrlRegex, { timeout: 30000 }),
      invalidCredentialsAlert.waitFor({ state: 'visible', timeout: 30000 })
    ]);

    if (!landingUrlRegex.test(this.page.url())) {
      throw new Error('Login failed: invalid username or password for the provided OpenMRS credentials.');
    }
  }
}
