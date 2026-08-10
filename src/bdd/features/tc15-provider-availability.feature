Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate provider-based slot availability

  Scenario: TC15 Verify Provider Availability
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then provider availability should display slots based on selected provider schedule
