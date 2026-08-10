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

Then('morning filter should display only morning appointment slots', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyMorningFilter(jsErrors);
});

Then('afternoon filter should display only afternoon appointment slots', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyAfternoonFilter(jsErrors);
});

Then('evening filter should display only evening appointment slots', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyEveningFilter(jsErrors);
});

Then('no slots available message should be displayed when no appointments exist', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyNoSlotsAvailable(jsErrors);
});

Then('provider availability should display slots based on selected provider schedule', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyProviderAvailability(jsErrors);
});

Then('location filter should refresh appointment slots for selected location', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyLocationFilter(jsErrors);
});

Then('service filter should refresh appointment slots for selected service', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyServiceFilter(jsErrors);
});

Then('appointment duration should match configured schedule duration', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyAppointmentDuration(jsErrors);
});

Then('unavailable slots should not be selectable', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyUnavailableSlotSelection(jsErrors);
});

Then('booked slots should not be available for selection', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyBookedSlot(jsErrors);
});

Then('available appointment slot should be selectable', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyAvailableSlotSelection(jsErrors);
});

Then('booked slot should no longer appear in available slots after booking', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifySlotUpdateAfterBooking(jsErrors);
});

Then('cancelled slot should become available again after refresh', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifySlotUpdateAfterCancellation(jsErrors);
});

Then('simultaneous booking should allow only one successful booking attempt', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifySimultaneousBookingHandling(jsErrors);
});

Then('system should prevent overlapping appointment booking attempts', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyOverlappingAppointmentsPrevented(jsErrors);
});

Then('provider leave date should not display any available appointment slots', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyProviderLeaveNoSlots(jsErrors);
});

Then('holiday schedule date should not display any available appointment slots', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyHolidayScheduleNoSlots(jsErrors);
});

Then('available appointment slots should be within configured clinic working hours', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyClinicWorkingHours(jsErrors);
});

Then('disabled slots should not be clickable', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifyDisabledSlotsNotClickable(jsErrors);
});

Then('appointment slots should be displayed in chronological order', async ({ page }) => {
  const appointmentsPage = new AppointmentsPage(page);
  await appointmentsPage.verifySlotSortingChronological(jsErrors);
});
