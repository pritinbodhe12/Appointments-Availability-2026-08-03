Feature: Appointment Availability
  As an OpenMRS user
  I want to validate slot timing
  So that available slots are within clinic working hours

  Scenario: TC28 Verify Clinic Working Hours
    Given I log in to OpenMRS O3 with valid credentials
    When I navigate to the Appointment Availability page
    And I open the Appointments calendar action
    Then available appointment slots should be within configured clinic working hours
