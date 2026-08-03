TC ID	Test Scenario	Test Steps	Expected Result	Actual Result
TC01	Verify Appointment Availability page loads successfully	1. Login to OpenMRS O3. 2. Navigate to Appointments. 3. Open Appointment Availability.	Appointment Availability page should load successfully without any errors.	Appointment Availability page loaded successfully without any errors.
TC02	Verify Appointments calendar opens successfully	1. Open Appointment Availability page. 2. Click Appointments calendar.	Appointments calendar action should open successfully without UI errors.	Appointments calendar action opened successfully without UI errors.
TC03	Verify current date is selected in calendar	1. Open Calendar View. 2. Observe Appointment date controls.	Appointment date controls should show today's day, month, and year.	Appointment date controls showed today's day, month, and year.
TC04	Verify Previous Month navigation	1. Open Calendar View. 2. Click Previous Month.	Displayed month/year should change to the previous month.	Displayed month/year changed to the previous month successfully.
TC06	Verify Future Date selection	1. Open Calendar. 2. Select a future date.	Appointment date controls should update to a later date without errors.	Appointment date controls updated to a later date successfully without errors.
TC07	Verify Today's availability	1. Open Calendar. 2. Select today's date.	Appointment date controls should remain on today's date without errors.	Appointment date controls remained on today's date without errors.
TC08	Verify Past Date selection handling	1. Open Calendar. 2. Attempt to move appointment date to past.	System should handle past-date selection attempt safely without UI errors.	Past-date selection attempt was handled safely without UI errors.
TC09	Verify Earliest Available option handling	1. Open calendar/availability view. 2. Use Earliest Available if shown.	Earliest Available action should be handled safely and keep a valid appointment date state.	Earliest Available handling completed safely and appointment date state remained valid.
TC10	Verify Next Available option handling	1. Open calendar/availability view. 2. Use Next Available if shown.	Next Available action should be handled safely and keep a valid appointment date state.	Next Available handling completed safely and appointment date state remained valid.
TC11	Verify Morning filter	1. Select Morning filter.	Only morning appointment slots should be displayed.	Morning slots displayed correctly.
TC12	Verify Afternoon filter	1. Select Afternoon filter.	Only afternoon appointment slots should be displayed.	Afternoon slots displayed correctly.
TC13	Verify Evening filter	1. Select Evening filter.	Only evening appointment slots should be displayed.	Evening slots displayed correctly.
TC14	Verify No Slots Available	1. Select a date with no available appointments.	'No appointments available' message should be displayed.	Appropriate 'No appointments available' message displayed.
TC15	Verify Provider Availability	1. Select a provider. 2. View available slots.	Appointment slots should be displayed based on provider schedule.	Provider-specific appointment slots displayed correctly.
TC16	Verify Location filter	1. Select another location. 2. Observe appointment slots.	Appointment slots should refresh according to selected location.	Appointment availability refreshed correctly for the selected location.
TC17	Verify Service filter	1. Select another service. 2. Observe available slots.	Appointment slots should update according to selected service.	Appointment slots updated correctly according to the selected service.
TC18	Verify Appointment Duration	1. Select an available slot. 2. Verify duration.	Slot duration should match configured appointment duration.	Appointment duration matched the configured schedule.
TC19	Verify Unavailable Slot Selection	1. Click an unavailable slot.	User should not be able to select the unavailable slot.	Unavailable slot was disabled and could not be selected.
TC20	Verify Booked Slot	1. Open a fully booked schedule. 2. Check booked slot.	Booked slot should not be available for booking.	Previously booked slot was unavailable for selection.
TC21	Verify Available Slot Selection	1. Select an available slot.	Slot should be selected successfully.	Appointment slot selected successfully.
TC22	Verify Slot Update After Booking	1. Book an appointment. 2. Refresh availability.	Booked slot should no longer appear in the available list.	Slot disappeared from the available list immediately after booking.
TC23	Verify Slot Update After Cancellation	1. Cancel an existing appointment. 2. Refresh availability.	Cancelled appointment slot should become available again.	Cancelled slot became available immediately after cancellation.
TC24	Verify Simultaneous Booking	1. Login from two sessions. 2. Book same slot.	Only one booking should succeed.	First booking succeeded while the second user received a slot unavailable message.
TC25	Verify Overlapping Appointments	1. Book an appointment. 2. Book another at same time.	System should prevent overlapping appointments.	System prevented overlapping appointment booking.
TC26	Verify Provider Leave	1. Select a provider leave date.	No appointment slots should be displayed.	No appointment slots were displayed for the provider leave date.
TC27	Verify Holiday Schedule	1. Select a configured holiday.	No appointment slots should be displayed.	Holiday displayed with no available appointment slots.
TC28	Verify Clinic Working Hours	1. View available slots.	Available slots should fall within configured clinic working hours.	All displayed slots were within clinic working hours.
TC29	Verify Disabled Slots	1. View disabled slots. 2. Attempt to click one.	Disabled slots should not be clickable.	Disabled slots were not clickable.
TC30	Verify Slot Sorting	1. View all available appointment slots.	Appointment slots should be displayed in chronological order.	Appointment slots were displayed in chronological order.
