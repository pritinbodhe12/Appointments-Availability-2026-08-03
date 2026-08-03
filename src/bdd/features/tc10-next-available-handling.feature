Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate Next Available handling

  Scenario: TC10 Verify Next Available option handling
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then next available option handling should keep a valid appointment date state
