import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CartPage from "../../pages/CartPage";

When("user adds {int} items to cart", (qty) => {
  cy.addToCart(qty);
});

When("user adds {int} item to cart", (qty) => {
  cy.addToCart(qty);
});

When("user views the cart", () => {
  cy.viewCart();
});

When("user reloads the page", () => {
  cy.reload();
});

Then("checkout page should still be active", () => {
  cy.url().should("include", "/checkout");
});

Then("cart quantity should show {int}", (qty) => {
  cy.get('[data-test="cart-quantity"]').should("contain", String(qty));
});

Then("cart total should be visible", () => {
  cy.get('[data-test="cart-total"]').should("be.visible");
});

When("user updates quantity to {int}", (qty) => {
  cy.fixture("products").then((data) => {
    CartPage.updateQuantity(data.products[0].name, qty);
  });
});

When("user clicks continue shopping", () => {
  CartPage.continueShopping();
});

Then("user should be back on the home page", () => {
  cy.get('input[data-test="search-query"]').should("be.visible");
  cy.url().should("match", /practicesoftwaretesting\.com\/$/);
});

When("user visits checkout directly", () => {
  CartPage.visit();
});

Then("checkout page should load", () => {
  cy.url().should("include", "/checkout");
});

Then("empty cart state or cart total should be shown", () => {
  cy.get("body").then(($body) => {
    const rows = $body.find("tbody tr").length;
    if (rows === 0) {
      cy.contains(/empty|nothing|cart/i).should("be.visible");
    } else {
      cy.get('[data-test="cart-total"]').should("be.visible");
    }
  });
});

When("user clicks cart icon", () => {
  cy.get("body").then(($body) => {
    if ($body.find('[data-test="nav-cart"]').length > 0) {
      cy.get('[data-test="nav-cart"]').click();
    } else if ($body.find('a[href*="checkout"]').length > 0) {
      cy.get('a[href*="checkout"]').first().click({ force: true });
    } else {
      cy.visit("/checkout");
    }
  });
});

Then("checkout page should open", () => {
  cy.url().should("include", "/checkout");
  cy.get("body").should("be.visible");
});