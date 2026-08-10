Feature: Appointment Availability
  As an OpenMRS user
  I want to open appointment availability
  So that I can validate booked slot behavior

  Scenario: TC20 Verify Booked Slot
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then booked slots should not be available for selection
