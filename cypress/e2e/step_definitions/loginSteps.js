import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("user opens login page", () => {
  LoginPage.visit();
});

When("user enters valid credentials", () => {
  cy.fixture("users").then((users) => {
    LoginPage.enterEmail(users.validUsers[0].email);
    LoginPage.enterPassword(users.validUsers[0].password);
  });
});

When("clicks login button", () => {
  LoginPage.clickLogin();
});

Then("account page should appear", () => {
  cy.url().should("include", "/account");
});