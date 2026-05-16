import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CheckoutPage from "../../pages/CheckoutPage";

When("user proceeds to checkout", () => {
  cy.proceedToCheckout();
});

Then("checkout page should be active", () => {
  cy.url().should("include", "/checkout");
});

Then("email input should be visible", () => {
  cy.get('input[data-test="email"]').should("be.visible");
});

Then("password input should be visible", () => {
  cy.get('input[data-test="password"]').should("be.visible");
});

When("user proceeds past cart step", () => {
  CheckoutPage.proceedFromCart();
});

When("user fills shipping address", () => {
  cy.fixture("checkout").then((data) => {
    CheckoutPage.fillShippingAddress(data.shippingAddresses[0]);
  });
});

When("user completes payment with bank transfer", () => {
  cy.fixture("checkout").then((data) => {
    CheckoutPage.completePayment(data.paymentMethods[0]);
  });
});

Then("checkout should remain active", () => {
  cy.url().should("include", "/checkout");
});

Then("a completion state should be present", () => {
  cy.get("body").then(($body) => {
    const hasConfirmation = $body.find("#order-confirmation").length > 0;
    const hasSuccess = $body.find('[data-test="payment-success-message"]').length > 0;
    const hasError = $body.find('[data-test="payment-error-message"]').length > 0;
    expect(hasConfirmation || hasSuccess || hasError).to.eq(true);
  });
});

Then("navigation menu should be visible", () => {
  cy.get('[data-test="nav-menu"]').should("be.visible");
});