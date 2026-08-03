Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate Earliest Available handling

  Scenario: TC09 Verify Earliest Available option handling
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then earliest available option handling should keep a valid appointment date state
