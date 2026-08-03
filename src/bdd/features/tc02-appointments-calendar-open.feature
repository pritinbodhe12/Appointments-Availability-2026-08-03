Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can confirm the page loads successfully

  Scenario: TC02 Verify Appointments calendar opens successfully
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then the Appointments calendar action should load without any errors
