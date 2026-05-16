class CartPage {
  visit() {
    cy.visit("/checkout");
  }

  updateQuantity(productName, qty) {
    cy.contains("tr", productName)
      .find('input[data-test="product-quantity"]')
      .clear()
      .type(qty);
    cy.contains("tr", productName)
      .find('[data-test="update-cart"]')
      .click();
  }

  continueShopping() {
    cy.get('[data-test="continue-shopping"]').click();
  }

  proceedToCheckout() {
    cy.get('[data-test="proceed-1"]').click();
  }

  getCartQuantity() {
    return cy.get('[data-test="cart-quantity"]');
  }

  getCartTotal() {
    return cy.get('[data-test="cart-total"]');
  }
}

export default new CartPage();