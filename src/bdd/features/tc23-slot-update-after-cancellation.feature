Feature: Appointment Availability
  As an OpenMRS user
  I want to cancel an appointment
  So that I can verify the slot becomes available again

  Scenario: TC23 Verify Slot Update After Cancellation
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then cancelled slot should become available again after refresh
