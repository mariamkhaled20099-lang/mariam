Feature: Login functionality

Scenario: Valid login
  Given user opens login page
  When user enters valid credentials
  And clicks login button
  Then account page should appear