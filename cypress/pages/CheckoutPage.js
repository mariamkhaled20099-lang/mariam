class CheckoutPage {
  proceedFromCart() {
    cy.get('[data-test="proceed-2"]').click();
    cy.wait(1500);
  }

  fillShippingAddress(address) {
    // Wait for the address form to appear after proceed-2
    cy.get('[data-test="street"]', { timeout: 8000 }).should("be.visible");
    cy.get('[data-test="street"]').clear().type(address.street);
    cy.get('[data-test="city"]').clear().type(address.city);
    cy.get('[data-test="state"]').clear().type(address.state);
    cy.get('[data-test="country"]').select(address.country);
    cy.get('[data-test="postcode"]').clear().type(address.postcode);
    cy.get('[data-test="proceed-3"]').click();
    cy.wait(1500);
  }

  selectPaymentMethod(method) {
    cy.get('[data-test="payment-method"]', { timeout: 8000 })
      .should("be.visible")
      .select(method.type);
  }

  confirmOrder() {
    cy.get('[data-test="finish"]').click();
    cy.wait(2000);
  }

  completePayment(paymentMethod) {
    this.selectPaymentMethod(paymentMethod);
    this.confirmOrder();
  }
}

export default new CheckoutPage();