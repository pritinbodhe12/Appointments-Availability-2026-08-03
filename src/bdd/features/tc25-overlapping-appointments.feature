Feature: Appointment Availability
  As an OpenMRS user
  I want to prevent overlapping bookings
  So that the same time slot cannot be double-booked

  Scenario: TC25 Verify Overlapping Appointments
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then system should prevent overlapping appointment booking attempts
