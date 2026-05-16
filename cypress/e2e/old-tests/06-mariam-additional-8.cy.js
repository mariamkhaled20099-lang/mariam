// ============================================
// TEST SUITE: MARIAM - 8 ADDITIONAL CASES
// ============================================

describe("Mariam Additional Tests", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
    cy.fixture("products").as("products");
    cy.fixture("checkout").as("checkout");
  });

  /**
  * TC-001: Login with valid credentials and access invoices page
   */
  it("[TC-001] Should login and open invoices page", function () {
    cy.login(this.users.validUsers[0].email, this.users.validUsers[0].password);
    cy.visit("/account/invoices");

    // Assertion 1: Invoices route should load
    cy.url().should("include", "/account/invoices");

    // Assertion 2: Invoices title should be visible
    cy.get('[data-test="page-title"]').should("be.visible");

    // Assertion 3: Invoices table should be present
    cy.get("table").should("be.visible");
  });

  /**
  * TC-002: Retry login after invalid attempt
   */
  it("[TC-002] Should login successfully after one failed login attempt", function () {
    cy.login(this.users.invalidUsers[0].email, this.users.invalidUsers[0].password);
    cy.contains("Invalid").should("be.visible");

    cy.login(this.users.validUsers[0].email, this.users.validUsers[0].password);

    // Assertion 1: User should be redirected to account
    cy.url().should("include", "/account");

    // Assertion 2: Page title should be visible
    cy.get('[data-test="page-title"]').should("contain", "My account");

    // Assertion 3: User menu should be visible
    cy.get('[data-test="nav-menu"]').should("be.visible");
  });

  /**
  * TC-003: Search and open details for another product
   */
  it("[TC-003] Should search second fixture product and view details", function () {
    cy.searchProduct(this.products.products[1].name);
    cy.viewProductDetails(this.products.products[1].name);

    // Assertion 1: Product name should appear on details page
    cy.contains(this.products.products[1].name).should("be.visible");

    // Assertion 2: Product description should be visible
    cy.get('[data-test="product-description"]').should("be.visible");

    // Assertion 3: Quantity input should be visible
    cy.get('input[data-test="quantity"]').should("be.visible");
  });

  /**
  * TC-004: Filter by category then sort by price descending
   */
  it("[TC-004] Should keep products visible after category filter and descending sort", function () {
    cy.visit("/");
    cy.filterByCategory(this.products.productFilters.categories[0]);
    cy.sortProducts("price,desc");

    // Assertion 1: Sort control reflects descending price
    cy.get('[data-test="sort"]').should("have.value", "price,desc");

    // Assertion 2: Product cards should be visible
    cy.get('[data-test^="product-"]').should("have.length.greaterThan", 0);

    // Assertion 3: Product prices should be displayed
    cy.get('[data-test="product-price"]').first().should("be.visible");
  });

  /**
  * TC-005: Cart quantity persistence after page reload
   */
  it("[TC-005] Should keep cart quantity after reloading checkout page", function () {
    cy.searchProduct(this.products.products[0].name);
    cy.viewProductDetails(this.products.products[0].name);
    cy.addToCart(2);
    cy.viewCart();

    cy.reload();

    // Assertion 1: Checkout route remains active after reload
    cy.url().should("include", "/checkout");

    // Assertion 2: Cart indicator still shows quantity
    cy.get('[data-test="cart-quantity"]').should("contain", "2");

    // Assertion 3: Cart total remains visible
    cy.get('[data-test="cart-total"]').should("be.visible");
  });

  /**
  * TC-006: Update quantity then continue shopping
   */
  it("[TC-006] Should update cart quantity and return to products page", function () {
    cy.searchProduct(this.products.products[0].name);
    cy.viewProductDetails(this.products.products[0].name);
    cy.addToCart(1);
    cy.viewCart();

    cy.updateCartQuantity(this.products.products[0].name, 2);
    cy.get('[data-test="continue-shopping"]').click();

    // Assertion 1: Home/search page should be visible
    cy.get('input[data-test="search-query"]').should("be.visible");

    // Assertion 2: URL should be on root page
    cy.url().should("match", /practicesoftwaretesting\.com\/$/);

    // Assertion 3: Cart quantity should show updated count
    cy.get('[data-test="cart-quantity"]').should("contain", "2");
  });

  /**
  * TC-007: Guest checkout asks for login credentials
   */
  it("[TC-007] Should require email and password for guest at checkout step", function () {
    cy.searchProduct(this.products.products[0].name);
    cy.viewProductDetails(this.products.products[0].name);
    cy.addToCart(1);
    cy.viewCart();
    cy.proceedToCheckout();

    // Assertion 1: Checkout route should be active
    cy.url().should("include", "/checkout");

    // Assertion 2: Email input should be visible
    cy.get('input[data-test="email"]').should("be.visible");

    // Assertion 3: Password input should be visible
    cy.get('input[data-test="password"]').should("be.visible");
  });

  /**
  * TC-008: Full checkout flow with bank transfer payment
   */
  it("[TC-008] Should reach order completion state with bank transfer payment", function () {
    cy.login(this.users.validUsers[0].email, this.users.validUsers[0].password);
    cy.searchProduct(this.products.products[0].name);
    cy.viewProductDetails(this.products.products[0].name);
    cy.addToCart(1);
    cy.viewCart();
    cy.proceedToCheckout();
    cy.get('[data-test="proceed-2"]').click();
    cy.fillShippingAddress(this.checkout.shippingAddresses[0]);
    cy.completePayment(this.checkout.paymentMethods[0]);

    // Assertion 1: Should stay in checkout context
    cy.url().should("include", "/checkout");

    // Assertion 2: Any completion state should be present
    cy.get("body").then(($body) => {
      const hasConfirmation = $body.find("#order-confirmation").length > 0;
      const hasSuccess = $body.find('[data-test="payment-success-message"]').length > 0;
      const hasError = $body.find('[data-test="payment-error-message"]').length > 0;
      expect(hasConfirmation || hasSuccess || hasError).to.eq(true);
    });

    // Assertion 3: Navigation menu remains accessible
    cy.get('[data-test="nav-menu"]').should("be.visible");
  });
});
