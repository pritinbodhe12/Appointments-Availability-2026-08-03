Feature: Appointment Availability
  As an OpenMRS user
  I want to validate provider leave behavior
  So that provider leave dates do not show available slots

  Scenario: TC26 Verify Provider Leave
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then provider leave date should not display any available appointment slots
