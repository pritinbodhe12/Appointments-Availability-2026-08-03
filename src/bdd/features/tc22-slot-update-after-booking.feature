Feature: Appointment Availability
  As an OpenMRS user
  I want to book an appointment
  So that I can verify the booked slot is no longer available

  Scenario: TC22 Verify Slot Update After Booking
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then booked slot should no longer appear in available slots after booking
