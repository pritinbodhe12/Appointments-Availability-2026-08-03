Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate Afternoon filter behaviour

  Scenario: TC12 Verify Afternoon filter
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then afternoon filter should display only afternoon appointment slots
