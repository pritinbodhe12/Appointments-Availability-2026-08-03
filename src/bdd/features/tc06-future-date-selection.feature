Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate future date selection

  Scenario: TC06 Verify Future Date selection
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then future date selection should update to a later appointment date
