class ProductPage {
  search(term) {
    cy.get('[data-test="search-query"]').clear().type(term);
    cy.get('[data-test="search-submit"]').click();
  }

  openProduct(name) {
    cy.contains('[data-test^="product-"]', name).click();
  }

  filterByCategory(category) {
    cy.get("app-root").should("be.visible");
    cy.contains(category).should("be.visible").click();
  }

  sortBy(value) {
    cy.get('[data-test="sort"]').select(value);
  }

  setQuantity(qty) {
    cy.get('input[data-test="quantity"]').clear().type(qty);
  }

  addToCart() {
    cy.get('[data-test="add-to-cart"]').click();
  }
}

export default new ProductPage();