Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate appointment duration behavior

  Scenario: TC18 Verify Appointment Duration
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then appointment duration should match configured schedule duration
