Feature: Appointment Availability
  As an OpenMRS user
  I want ordered appointment slots
  So that slots are listed in chronological order

  Scenario: TC30 Verify Slot Sorting
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then appointment slots should be displayed in chronological order
