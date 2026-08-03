import { createBdd, test } from 'playwright-bdd';
import { AppointmentsPage } from '../../pages/AppointmentsPage';
import { LoginPage } from '../../pages/LoginPage';

const { Given, When, Then } = createBdd(test);

const baseLoginUrl = 'https://o3.openmrs.org/openmrs/spa/login';
const username = 'admin';
const password = 'Admin123';

let jsErrors: string[] = [];

Given('I log in to OpenMRS O3 with valid credentials', async ({ page }) => {
  jsErrors = [];
  page.on('pageerror', (error) => jsErrors.push(error.message));

  const loginPage = new LoginPage(page);
  await loginPage.goto(baseLoginUrl);
  await loginPage.login(username, password);
});

When('I navigate to the Appointment Availability page', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.openAppointments();
  await appointmentsPage.openAvailabilityIfPresent();
});

When('I open the Appointments calendar action', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.openAppointmentsCalendar();
});

Then('the Appointment Availability page should load successfully without any errors', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyAvailabilityPageLoaded(jsErrors);
});

Then('the Appointments calendar action should load without any errors', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyCalendarActionLoaded(jsErrors);
});

Then('the current date should be selected in appointment date controls', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyCurrentDateSelectedInCalendar(jsErrors);
});

Then('previous month navigation should display the previous month', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyPreviousMonthNavigation(jsErrors);
});

Then('future date selection should update to a later appointment date', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyFutureDateSelection(jsErrors);
});

Then('today availability should remain on current appointment date without errors', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyTodaysAvailability(jsErrors);
});

Then('past date selection attempt should be handled safely without UI errors', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyPastDateSelectionHandled(jsErrors);
});

Then('earliest available option handling should keep a valid appointment date state', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyEarliestAvailableHandled(jsErrors);
});

Then('next available option handling should keep a valid appointment date state', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyNextAvailableHandled(jsErrors);
});
