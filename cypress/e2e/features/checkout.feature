Feature: Checkout process

  Scenario: Guest checkout requires credentials
    When user searches for the first product
    And user clicks on the first product
    And user adds 1 item to cart
    And user views the cart
    And user proceeds to checkout
    Then checkout page should be active
    And email input should be visible
    And password input should be visible

  Scenario: Full checkout with bank transfer
    Given user opens login page
    When user enters valid credentials
    And clicks login button
    Then account page should appear
    When user searches for the first product
    And user clicks on the first product
    And user adds 1 item to cart
    And user views the cart
    And user proceeds to checkout
    And user proceeds past cart step
    And user fills shipping address
    And user completes payment with bank transfer
    Then checkout should remain active
    And a completion state should be present
    And navigation menu should be visible