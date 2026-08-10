Feature: Appointment Availability
  As an OpenMRS user
  I want to validate holiday schedule behavior
  So that holidays do not show available slots

  Scenario: TC27 Verify Holiday Schedule
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then holiday schedule date should not display any available appointment slots
