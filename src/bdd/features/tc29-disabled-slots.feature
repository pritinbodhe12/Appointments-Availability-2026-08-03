Feature: Appointment Availability
  As an OpenMRS user
  I want disabled slots to be protected
  So that disabled slots cannot be selected

  Scenario: TC29 Verify Disabled Slots
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then disabled slots should not be clickable
