describe("Visual Regression - Static Pages", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
    cy.get("body").should("be.visible");
  });

  context("Home Page Visual Tests", () => {
    it.only("should match the home page layout", () => {
      cy.matchImageSnapshot("home-page-full");
    });

    it("should match the hero section design", () => {
      cy.visualSnapshotElement(".hero-section", "hero-section");
    });

    it("should match the features grid layout", () => {
      cy.visualSnapshotElement(".features-grid", "features-grid");
    });

    it("should match navigation bar appearance", () => {
      cy.visualSnapshotElement(".navbar", "navigation-bar");
    });
  });

  context("Login Page Visual Tests", () => {
    beforeEach(() => {
      cy.visit("/login");
      cy.waitForPageLoad();
    });

    it("should match the login form design", () => {
      cy.visualSnapshot("login-page-full");
    });

    it("should match the login card component", () => {
      cy.visualSnapshotElement('[data-cy="login-card"]', "login-card");
    });

    it("should show proper input field styling", () => {
      cy.get('[data-cy="email-input"]').should("be.visible");
      cy.get('[data-cy="password-input"]').should("be.visible");

      cy.visualSnapshotElement(".auth-form", "login-form-inputs");
    });
  });

  context("Signup Page Visual Tests", () => {
    beforeEach(() => {
      cy.visit("/signup");
      cy.waitForPageLoad();
    });

    it("should match the signup form initial state", () => {
      cy.visualSnapshot("signup-page-step-1");
    });

    it("should match step indicator design", () => {
      cy.visualSnapshotElement(".signup-steps", "signup-steps");
    });

    it("should match each form step layout", () => {
      cy.visualSnapshotElement(
        '.step-content[data-step="1"]',
        "signup-step-1-content"
      );

      cy.get('[data-cy="next-button"]').click();
      cy.wait(300);
      cy.visualSnapshot("signup-page-step-2");
      cy.visualSnapshotElement(
        '.step-content[data-step="2"]',
        "signup-step-2-content"
      );

      cy.get('[data-cy="next-button"]').click();
      cy.wait(300);
      cy.visualSnapshot("signup-page-step-3");
      cy.visualSnapshotElement(
        '.step-content[data-step="3"]',
        "signup-step-3-content"
      );
    });
  });

  context("Employee Management Visual Tests", () => {
    beforeEach(() => {
      cy.visit("/employees");
      cy.waitForPageLoad();
    });

    it("should match the employees page layout", () => {
      cy.visualSnapshot("employees-page-full");
    });

    it("should match the employees header section", () => {
      cy.visualSnapshotElement(".employees-header", "employees-header");
    });

    it("should match the search and filter bar", () => {
      cy.visualSnapshotElement(
        '[data-cy="search-filter-bar"]',
        "search-filter-bar"
      );
    });

    it("should match employee cards layout", () => {
      cy.visualSnapshotElement('[data-cy="employees-grid"]', "employees-grid");
    });

    it("should match individual employee card design", () => {
      cy.visualSnapshotElement(
        '[data-cy="employee-card-1"]',
        "employee-card-single"
      );
    });
  });

  context("Responsive Design Visual Tests", () => {
    it("should match mobile layout on home page", () => {
      cy.testResponsiveVisual("home-page-responsive", [
        { width: 375, height: 667, device: "mobile" },
        { width: 768, height: 1024, device: "tablet" },
      ]);
    });

    it("should match mobile layout on login page", () => {
      cy.visit("/login");
      cy.waitForPageLoad();
      cy.testResponsiveVisual("login-page-responsive");
    });
  });

  context("Empty States Visual Tests", () => {
    it("should match empty employee state", () => {
      cy.visit("/employees");
      cy.waitForPageLoad();
      cy.get('[data-cy="search-input"]').type("nonexistent");
      cy.wait(500);
      cy.visualSnapshot("employees-empty-state");
    });
  });
});
