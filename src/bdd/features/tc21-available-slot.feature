Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can select an available appointment slot

  Scenario: TC21 Verify Available Slot Selection
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then available appointment slot should be selectable
