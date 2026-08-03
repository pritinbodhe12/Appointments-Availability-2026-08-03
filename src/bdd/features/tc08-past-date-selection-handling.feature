Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate past-date selection handling

  Scenario: TC08 Verify Past Date selection handling
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then past date selection attempt should be handled safely without UI errors
