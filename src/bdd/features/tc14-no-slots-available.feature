Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate no-slots handling

  Scenario: TC14 Verify No Slots Available
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then no slots available message should be displayed when no appointments exist
