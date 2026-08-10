Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate Morning filter behaviour

  Scenario: TC11 Verify Morning filter
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then morning filter should display only morning appointment slots
