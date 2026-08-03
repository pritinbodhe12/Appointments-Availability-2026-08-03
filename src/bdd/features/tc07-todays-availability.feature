Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate today's availability behavior

  Scenario: TC07 Verify Today's availability
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then today availability should remain on current appointment date without errors
