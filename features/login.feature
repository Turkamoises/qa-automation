Feature: Login and session management (The Internet)

  Scenario: Successful login
    Given I am on the login page
    When I login with valid credentials
    Then I should see a success message

  Scenario: Invalid login attempt
    Given I am on the login page
    When I login with invalid credentials
    Then I should see an error message

  Scenario: Logout from secure area
    Given I am logged in
    When I logout
    Then I should be redirected to the login page
