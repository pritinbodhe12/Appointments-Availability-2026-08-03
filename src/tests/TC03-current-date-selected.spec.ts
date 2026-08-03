import { test } from '@playwright/test';
import { AppointmentsPage } from '../pages/AppointmentsPage';
import { LoginPage } from '../pages/LoginPage';

test('TC03 - Verify current date is selected in calendar', async ({ page }) => {
  const baseLoginUrl = 'https://o3.openmrs.org/openmrs/spa/login';
  const username = 'admin';
  const password = 'Admin123';

  const jsErrors: string[] = [];
  page.on('pageerror', (error) => jsErrors.push(error.message));

  const loginPage = new LoginPage(page);
  const appointmentsPage = new AppointmentsPage(page);

  await loginPage.goto(baseLoginUrl);
  await loginPage.login(username, password);
  await appointmentsPage.openAppointments();
  await appointmentsPage.openAvailabilityIfPresent();
  await appointmentsPage.openAppointmentsCalendar();
  await appointmentsPage.verifyCurrentDateSelectedInCalendar(jsErrors);
});
