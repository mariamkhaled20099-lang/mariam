// ============================================
// TEST SUITE: MARIAM - SEARCH & SORT
// ============================================

describe("Mariam Search and Sort Tests", () => {
  /**
  * TC-011: Product search with partial keyword
   */
  it("[TC-011] Should show matching results for partial search term", () => {
    cy.searchProduct("Drill");

    // Assertion 1: Search caption should be visible
    cy.get('[data-test="search-caption"]').should("be.visible");

    // Assertion 2: Search term should be displayed
    cy.get('[data-test="search-term"]').should("contain", "Drill");

    // Assertion 3: At least one product card should be shown
    cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
  });

  /**
  * TC-012: Sort switch from ascending to descending
   */
  it("[TC-012] Should switch product sort order between asc and desc", () => {
    cy.visit("/");

    cy.get('[data-test="sort"]').select("name,asc").should("have.value", "name,asc");
    cy.get('[data-test="sort"]').select("name,desc").should("have.value", "name,desc");

    // Assertion 1: Desc sort value should be selected
    cy.get('[data-test="sort"]').should("have.value", "name,desc");

    // Assertion 2: Product names should be visible
    cy.get('[data-test="product-name"]').should("have.length.greaterThan", 0);

    // Assertion 3: Search box should remain visible after sorting
    cy.get('input[data-test="search-query"]').should("be.visible");
  });
});