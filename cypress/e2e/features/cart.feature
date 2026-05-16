Feature: Cart functionality

  Scenario: Cart quantity persists after page reload
    When user searches for the first product
    And user clicks on the first product
    And user adds 2 items to cart
    And user views the cart
    And user reloads the page
    Then checkout page should still be active
    And cart quantity should show 2
    And cart total should be visible

  Scenario: Update cart quantity and continue shopping
    When user searches for the first product
    And user clicks on the first product
    And user adds 1 item to cart
    And user views the cart
    And user updates quantity to 2
    And user clicks continue shopping
    Then user should be back on the home page
    And cart quantity should show 2

  Scenario: Direct checkout visit with empty cart
    When user visits checkout directly
    Then checkout page should load
    And empty cart state or cart total should be shown

  Scenario: Cart icon navigation from home page
    Given user is on the home page
    When user clicks cart icon
    Then checkout page should open