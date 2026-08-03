Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can confirm the page loads successfully

  Scenario: TC01 Verify Appointment Availability page loads successfully
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    Then the Appointment Availability page should load successfully without any errors
