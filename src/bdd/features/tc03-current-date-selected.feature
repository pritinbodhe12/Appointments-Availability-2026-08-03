Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can confirm the page loads successfully

  Scenario: TC03 Verify current date is selected in calendar
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then the current date should be selected in appointment date controls
