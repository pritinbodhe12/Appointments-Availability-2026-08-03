Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate Evening filter behaviour

  Scenario: TC13 Verify Evening filter
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then evening filter should display only evening appointment slots
