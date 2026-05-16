Feature: Product search and sort

  Scenario: Search second fixture product and view details
    Given user is on the home page
    When user searches for the second product
    And user clicks on the second product
    Then product details page should appear
    And product description should be visible
    And quantity input should be visible

  Scenario: Filter by category then sort by price descending
    Given user is on the home page
    When user filters by first category
    And user sorts by price descending
    Then sort control should show price descending
    And product cards should be visible

  Scenario: Search with partial keyword
    Given user is on the home page
    When user searches for "Drill"
    Then search caption should be visible
    And search results should contain "Drill"
    And at least one product card should appear

  Scenario: Sort switch from ascending to descending
    Given user is on the home page
    When user sorts by name ascending
    And user sorts by name descending
    Then sort control should show name descending
    And product names should be visible
    And search box should remain visible