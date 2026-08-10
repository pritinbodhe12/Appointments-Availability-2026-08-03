Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate service filter behaviour

  Scenario: TC17 Verify Service filter
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then service filter should refresh appointment slots for selected service
