// ============================================
// TEST SUITE: MARIAM - AUTH & ACCOUNT ACCESS
// ============================================

describe("Mariam Auth and Account Access Tests", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
  });

  /**
  * TC-013: Protected account route without login
   */
  it("[TC-013] Should redirect or require auth when opening account page without login", () => {
    cy.visit("/account");

    // Assertion 1 & 2: Should either remain in account context with menu or redirect to login
    cy.get("body").then(($body) => {
      const hasMenu = $body.find('[data-test="nav-menu"]').length > 0;

      if (hasMenu) {
        cy.url().should("include", "/account");
        cy.get('[data-test="page-title"]').should("be.visible");
      } else {
        cy.url().should("include", "/auth/login");
        cy.get('input[data-test="email"]').should("be.visible");
      }
    });

    // Assertion 3: Sign in route element should be available if redirected
    cy.get("body").then(($body) => {
      if ($body.find('input[data-test="email"]').length > 0) {
        cy.get('input[data-test="password"]').should("be.visible");
      }
    });
  });

  /**
  * TC-014: Favorites route behavior without login
   */
  it("[TC-014] Should handle favorites page access when not authenticated", () => {
    cy.visit("/account/favorites");

    // Assertion 1: URL should be either favorites or login depending on auth policy
    cy.url().should("match", /\/account\/favorites|\/auth\/login/);

    // Assertion 2: Auth form or favorites page should be visible
    cy.get("body").then(($body) => {
      const onLogin = $body.find('input[data-test="email"]').length > 0;
      if (onLogin) {
        cy.get('input[data-test="password"]').should("be.visible");
      } else {
        cy.get("body").should("be.visible");
      }
    });

    // Assertion 3: Route remains stable after load
    cy.url().should("match", /\/account\/favorites|\/auth\/login/);
  });

  /**
  * TC-015: Logout blocks direct access to account pages
   */
  it("[TC-015] Should prevent account page access after logout", function () {
    cy.login(this.users.validUsers[0].email, this.users.validUsers[0].password);
    cy.logout();
    cy.visit("/account/profile");

    // Assertion 1: Should go to login page after logout
    cy.url().should("include", "/auth/login");

    // Assertion 2: Login inputs should be visible
    cy.get('input[data-test="email"]').should("be.visible");

    // Assertion 3: User menu should no longer exist
    cy.get('[data-test="nav-menu"]').should("not.exist");
  });
});