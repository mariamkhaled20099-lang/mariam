import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductPage from "../../pages/ProductPage";

Given("user is on the home page", () => {
  cy.visit("/");
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
});

When("user searches for the first product", () => {
  cy.visit("/");
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
  cy.fixture("products").then((data) => {
    ProductPage.search(data.products[0].name);
  });
});

When("user searches for the second product", () => {
  cy.visit("/");
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
  cy.fixture("products").then((data) => {
    ProductPage.search(data.products[1].name);
  });
});

When("user clicks on the first product", () => {
  cy.fixture("products").then((data) => {
    ProductPage.openProduct(data.products[0].name);
  });
});

When("user clicks on the second product", () => {
  cy.fixture("products").then((data) => {
    ProductPage.openProduct(data.products[1].name);
  });
});

Then("product details page should appear", () => {
  cy.fixture("products").then((data) => {
    cy.contains(data.products[1].name).should("be.visible");
  });
});

Then("product description should be visible", () => {
  cy.get('[data-test="product-description"]').should("be.visible");
});

Then("quantity input should be visible", () => {
  cy.get('input[data-test="quantity"]').should("be.visible");
});

When("user filters by first category", () => {
  cy.fixture("products").then((data) => {
    const category = data.productFilters.categories[0];
    cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
    cy.contains(category).should("be.visible").click();
    cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
  });
});

When("user sorts by price descending", () => {
  ProductPage.sortBy("price,desc");
});

Then("sort control should show price descending", () => {
  cy.get('[data-test="sort"]').should("have.value", "price,desc");
});

Then("product cards should be visible", () => {
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
});

When("user searches for {string}", (term) => {
  cy.visit("/");
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
  ProductPage.search(term);
});

Then("search caption should be visible", () => {
  cy.get('[data-test="search-caption"]').should("be.visible");
});

Then("search results should contain {string}", (term) => {
  cy.get('[data-test="search-term"]').should("contain", term);
});

Then("at least one product card should appear", () => {
  cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);
});

When("user sorts by name ascending", () => {
  cy.get('[data-test="sort"]').select("name,asc").should("have.value", "name,asc");
});

When("user sorts by name descending", () => {
  cy.get('[data-test="sort"]').select("name,desc").should("have.value", "name,desc");
});

Then("sort control should show name descending", () => {
  cy.get('[data-test="sort"]').should("have.value", "name,desc");
});

Then("product names should be visible", () => {
  cy.get('[data-test="product-name"]').should("have.length.greaterThan", 0);
});

Then("search box should remain visible", () => {
  cy.get('[data-test="search-query"]').should("be.visible");
});