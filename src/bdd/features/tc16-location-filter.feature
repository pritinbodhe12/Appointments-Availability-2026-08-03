Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate location filter behaviour

  Scenario: TC16 Verify Location filter
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then location filter should refresh appointment slots for selected location
