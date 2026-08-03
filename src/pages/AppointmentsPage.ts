import { expect, Locator, Page } from '@playwright/test';

export class AppointmentsPage {
  readonly page: Page;
  readonly appointmentsNav: Locator;
  readonly appointmentsCalendarButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appointmentsNav = page.getByRole('link', { name: /appointments/i }).first();
    this.appointmentsCalendarButton = page.getByRole('button', { name: /appointments calendar/i }).first();
  }

  async openAppointments(): Promise<void> {
    const appMenuButton = this.page.getByRole('button', { name: /app menu/i }).first();

    if (!(await this.appointmentsNav.isVisible().catch(() => false))) {
      if (await appMenuButton.isVisible().catch(() => false)) {
        await appMenuButton.click();
      }
    }

    if (await this.appointmentsNav.isVisible().catch(() => false)) {
      await this.appointmentsNav.click();
    } else {
      const appointmentsUrl = new URL('/openmrs/spa/home/appointments', this.page.url()).toString();
      await this.page.goto(appointmentsUrl, { waitUntil: 'domcontentloaded' });
    }

    await expect(this.page).toHaveURL(/appointments/i, { timeout: 30000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openAvailabilityIfPresent(): Promise<void> {
    const availabilityEntry = this.page
      .getByRole('button', { name: /appointments calendar|appointment availability/i })
      .first();

    if (await availabilityEntry.isVisible().catch(() => false)) {
      await availabilityEntry.click();
    }
  }

  async openAppointmentsCalendar(): Promise<void> {
    await expect(this.appointmentsCalendarButton).toBeVisible({ timeout: 45000 });
    await this.appointmentsCalendarButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyCalendarActionLoaded(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const backButton = this.page.getByRole('button', { name: /back/i }).first();
    const prevMonthButton = this.page.getByRole('button', { name: /previous month|prev/i }).first();
    const nextMonthButton = this.page.getByRole('button', { name: /next month|next/i }).first();

    await expect(backButton).toBeVisible({ timeout: 45000 });
    await expect(prevMonthButton).toBeVisible({ timeout: 45000 });
    await expect(nextMonthButton).toBeVisible({ timeout: 45000 });

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyCurrentDateSelectedInCalendar(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const now = new Date();
    const expectedDay = String(now.getDate()).padStart(2, '0');
    const expectedMonth = String(now.getMonth() + 1).padStart(2, '0');
    const expectedYear = String(now.getFullYear());

    const dayValue = await this.page
      .getByRole('spinbutton', { name: /day, appointment date/i })
      .first()
      .evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim());
    const monthValue = await this.page
      .getByRole('spinbutton', { name: /month, appointment date/i })
      .first()
      .evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim());
    const yearValue = await this.page
      .getByRole('spinbutton', { name: /year, appointment date/i })
      .first()
      .evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim());

    expect(Number(dayValue)).toBe(Number(expectedDay));
    expect(Number(monthValue)).toBe(Number(expectedMonth));
    expect(Number(yearValue)).toBe(Number(expectedYear));

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyPreviousMonthNavigation(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const prevMonthButton = this.page.getByRole('button', { name: /previous month|prev/i }).first();
    const monthLabel = this.page.locator('main').getByText(/^[A-Za-z]{3}\s+\d{4}$/).first();

    await expect(prevMonthButton).toBeVisible({ timeout: 45000 });
    await expect(monthLabel).toBeVisible({ timeout: 45000 });

    const beforeLabel = ((await monthLabel.textContent()) ?? '').trim();
    await prevMonthButton.click();
    await expect(monthLabel).not.toHaveText(beforeLabel, { timeout: 45000 });

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyFutureDateSelection(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const daySpin = this.page.getByRole('spinbutton', { name: /day, appointment date/i }).first();
    const monthSpin = this.page.getByRole('spinbutton', { name: /month, appointment date/i }).first();
    const yearSpin = this.page.getByRole('spinbutton', { name: /year, appointment date/i }).first();

    const beforeDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeDate = new Date(beforeYear, beforeMonth - 1, beforeDay);

    await daySpin.click();
    await daySpin.press('ArrowUp');

    const afterDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterDate = new Date(afterYear, afterMonth - 1, afterDay);

    expect(afterDate.getTime()).toBeGreaterThan(beforeDate.getTime());

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyTodaysAvailability(jsErrors: string[]): Promise<void> {
    await this.verifyCurrentDateSelectedInCalendar(jsErrors);
  }

  async verifyPastDateSelectionHandled(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const daySpin = this.page.getByRole('spinbutton', { name: /day, appointment date/i }).first();
    await expect(daySpin).toBeVisible({ timeout: 45000 });

    await daySpin.click();
    await daySpin.press('ArrowDown');

    const dayValue = await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim());
    expect(Number.isFinite(Number(dayValue))).toBeTruthy();

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyEarliestAvailableHandled(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const daySpin = this.page.getByRole('spinbutton', { name: /day, appointment date/i }).first();
    const monthSpin = this.page.getByRole('spinbutton', { name: /month, appointment date/i }).first();
    const yearSpin = this.page.getByRole('spinbutton', { name: /year, appointment date/i }).first();

    const beforeDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeDate = new Date(beforeYear, beforeMonth - 1, beforeDay);

    const earliestAvailableButton = this.page.getByRole('button', { name: /earliest available/i }).first();
    if (await earliestAvailableButton.isVisible().catch(() => false)) {
      await earliestAvailableButton.click();
    }

    const afterDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterDate = new Date(afterYear, afterMonth - 1, afterDay);

    expect(Number.isFinite(afterDate.getTime())).toBeTruthy();
    if (await earliestAvailableButton.isVisible().catch(() => false)) {
      expect(afterDate.getTime()).toBeLessThanOrEqual(beforeDate.getTime());
    }

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyNextAvailableHandled(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });

    const daySpin = this.page.getByRole('spinbutton', { name: /day, appointment date/i }).first();
    const monthSpin = this.page.getByRole('spinbutton', { name: /month, appointment date/i }).first();
    const yearSpin = this.page.getByRole('spinbutton', { name: /year, appointment date/i }).first();

    const beforeDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const beforeDate = new Date(beforeYear, beforeMonth - 1, beforeDay);

    const nextAvailableButton = this.page.getByRole('button', { name: /next available/i }).first();
    if (await nextAvailableButton.isVisible().catch(() => false)) {
      await nextAvailableButton.click();
    }

    const afterDay = Number(
      await daySpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterMonth = Number(
      await monthSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterYear = Number(
      await yearSpin.evaluate((el) => (el.getAttribute('aria-valuenow') ?? el.textContent ?? '').trim())
    );
    const afterDate = new Date(afterYear, afterMonth - 1, afterDay);

    expect(Number.isFinite(afterDate.getTime())).toBeTruthy();
    if (await nextAvailableButton.isVisible().catch(() => false)) {
      expect(afterDate.getTime()).toBeGreaterThanOrEqual(beforeDate.getTime());
    }

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }

  async verifyAvailabilityPageLoaded(jsErrors: string[]): Promise<void> {
    await expect(this.page).toHaveURL(/openmrs\/spa\/home\/appointments/i, { timeout: 45000 });
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('body')).toBeVisible({ timeout: 45000 });

    const errorBanner = this.page.locator('text=/something went wrong|error occurred|unable to load/i').first();
    await expect(errorBanner).toHaveCount(0);
    expect(jsErrors, `Unexpected page JS errors: ${jsErrors.join(' | ')}`).toEqual([]);
  }
}
