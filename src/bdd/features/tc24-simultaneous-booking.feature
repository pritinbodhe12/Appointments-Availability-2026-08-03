Feature: Appointment Availability
  As an OpenMRS user
  I want to attempt booking from multiple sessions
  So that only one session can proceed for the same slot

  Scenario: TC24 Verify Simultaneous Booking
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then simultaneous booking should allow only one successful booking attempt
