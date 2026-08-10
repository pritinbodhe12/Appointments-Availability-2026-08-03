Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate unavailable slot behavior

  Scenario: TC19 Verify Unavailable Slot Selection
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then unavailable slots should not be selectable
