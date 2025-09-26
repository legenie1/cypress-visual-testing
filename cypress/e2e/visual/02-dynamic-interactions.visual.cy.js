describe("Visual Regression - Dynamic Interactions", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  context("Hover States and Animations", () => {
    it("should capture button hover states", () => {
      cy.get('[data-cy="get-started-btn"]').should("be.visible");
      cy.visualSnapshotElement(".cta-buttons", "buttons-normal-state");
      cy.get('[data-cy="get-started-btn"]').trigger("mouseover");
      cy.wait(200);
      cy.visualSnapshotElement(".cta-buttons", "buttons-hover-state");
    });

    it("should capture navigation link hover effects", () => {
      cy.visualSnapshotElement(".navbar", "nav-normal-state");
      cy.get('a[href="/login"]').trigger("mouseover");
      cy.wait(200);
      cy.visualSnapshotElement(".navbar", "nav-hover-state");
    });

    it("should capture feature card hover animations", () => {
      cy.visualSnapshotElement(".features-grid", "features-normal-state");
      cy.get('[data-cy="login-feature"]').trigger("mouseover");
      cy.wait(300);
      cy.visualSnapshotElement(".features-grid", "features-hover-state");
    });
  });

  context("Form Interactions and States", () => {
    beforeEach(() => {
      cy.visit("/login");
      cy.waitForPageLoad();
    });

    it("should capture form input focus states", () => {
      cy.visualSnapshotElement('[data-cy="login-form"]', "form-initial-state");
      cy.get('[data-cy="email-input"]').focus();
      cy.wait(200);
      cy.visualSnapshotElement('[data-cy="login-form"]', "form-email-focus");
      cy.get('[data-cy="email-input"]').type("user@example.com");
      cy.wait(200);
      cy.visualSnapshotElement('[data-cy="login-form"]', "form-email-filled");
      cy.get('[data-cy="password-input"]').focus();
      cy.wait(200);
      cy.visualSnapshotElement('[data-cy="login-form"]', "form-password-focus");
    });

    it("should capture form loading and success states", () => {
      cy.get('[data-cy="email-input"]').type("admin@example.com");
      cy.get('[data-cy="password-input"]').type("password123");
      cy.visualSnapshotElement('[data-cy="login-card"]', "form-filled-state");
      cy.get('[data-cy="login-button"]').click();
      cy.wait(500);
      cy.visualSnapshotElement('[data-cy="login-card"]', "form-loading-state");
      cy.wait(2000);
      cy.visualSnapshotElement('[data-cy="login-card"]', "form-success-state");
    });

    it("should capture checkbox and form element states", () => {
      cy.visualSnapshotElement('[data-cy="login-form"]', "checkbox-unchecked");
      cy.get('[data-cy="remember-checkbox"]').check();
      cy.wait(200);
      cy.visualSnapshotElement('[data-cy="login-form"]', "checkbox-checked");
    });
  });

  context("Multi-step Form Interactions", () => {
    beforeEach(() => {
      cy.visit("/signup");
      cy.waitForPageLoad();
    });

    it("should capture step transitions and progress indicators", () => {
      cy.visualSnapshot("signup-step-progression-1");
      cy.get('[data-cy="first-name-input"]').type("John");
      cy.get('[data-cy="last-name-input"]').type("Doe");
      cy.get('[data-cy="signup-email-input"]').type("john@example.com");
      cy.visualSnapshot("signup-step-1-filled");
      cy.get('[data-cy="next-button"]').click();
      cy.wait(300);
      cy.visualSnapshot("signup-step-progression-2");
      cy.get('[data-cy="signup-password-input"]').type("weak");
      cy.wait(200);
      cy.visualSnapshotElement(".password-strength", "password-strength-weak");
      cy.get('[data-cy="signup-password-input")')
        .clear()
        .type("StrongPass123!");
      cy.wait(200);
      cy.visualSnapshotElement(
        ".password-strength",
        "password-strength-strong"
      );
      cy.get('[data-cy="confirm-password-input"]').type("StrongPass123!");
      cy.get('[data-cy="next-button"]').click();
      cy.wait(300);
      cy.visualSnapshot("signup-step-progression-3");
    });

    it("should capture form validation states", () => {
      cy.get('[data-cy="next-button"]').click();
      cy.wait(200);
      cy.visualSnapshot("signup-validation-errors");
    });
  });

  context("Modal Interactions", () => {
    beforeEach(() => {
      cy.visit("/employees");
      cy.waitForPageLoad();
    });

    it("should capture modal open/close transitions", () => {
      cy.visualSnapshot("employees-before-modal");
      cy.get('[data-cy="add-employee-btn"]').click();
      cy.wait(300);
      cy.visualSnapshot("employees-modal-open");
      cy.get('[data-cy="employee-name-input"]').type("Jane Smith");
      cy.get('[data-cy="employee-email-input"]').type("jane@example.com");
      cy.wait(200);
      cy.visualSnapshotElement(
        '[data-cy="employee-modal"]',
        "modal-form-filled"
      );
      cy.get('[data-cy="modal-close"]').click();
      cy.wait(300);
      cy.visualSnapshot("employees-modal-closed");
    });

    it("should capture modal form states", () => {
      cy.get('[data-cy="add-employee-btn"]').click();
      cy.wait(300);
      cy.get('[data-cy="employee-name-input"]').focus();
      cy.wait(200);
      cy.visualSnapshotElement(".modal-form", "modal-name-focus");
      cy.get('[data-cy="employee-department-select"]').select("engineering");
      cy.wait(200);
      cy.visualSnapshotElement(".modal-form", "modal-dropdown-selected");
    });
  });

  context("Search and Filter Interactions", () => {
    beforeEach(() => {
      cy.visit("/employees");
      cy.waitForPageLoad();
    });

    it("should capture search functionality visual changes", () => {
      cy.visualSnapshot("employees-search-initial");
      cy.get('[data-cy="search-input"]').type("John");
      cy.wait(500);
      cy.visualSnapshot("employees-search-filtered");
      cy.get('[data-cy="search-input"]').clear();
      cy.wait(500);
      cy.visualSnapshot("employees-search-cleared");
    });

    it("should capture filter dropdown interactions", () => {
      cy.visualSnapshotElement(
        '[data-cy="search-filter-bar"]',
        "filter-bar-initial"
      );
      cy.get('[data-cy="department-filter"]').select("engineering");
      cy.wait(500);
      cy.visualSnapshot("employees-department-filtered");
      cy.visualSnapshotElement(
        '[data-cy="search-filter-bar"]',
        "filter-bar-selected"
      );
    });
  });

  context("Employee Card Interactions", () => {
    beforeEach(() => {
      cy.visit("/employees");
      cy.waitForPageLoad();
    });

    it("should capture employee card hover states", () => {
      cy.visualSnapshotElement(
        '[data-cy="employee-card-1"]',
        "employee-card-normal"
      );
      cy.get('[data-cy="employee-card-1"]').trigger("mouseover");
      cy.wait(300);
      cy.visualSnapshotElement(
        '[data-cy="employee-card-1"]',
        "employee-card-hover"
      );
      cy.get('[data-cy="edit-employee-1"]').trigger("mouseover");
      cy.wait(200);
      cy.visualSnapshotElement(
        '[data-cy="employee-card-1"]',
        "employee-card-action-hover"
      );
    });
  });

  context("Loading States", () => {
    it("should capture loading spinner appearance", () => {
      cy.visit("/employees");
      cy.intercept("GET", "**/*", (req) => {
        req.reply((res) => {
          res.delay(1000);
        });
      });
      cy.visit("/employees?slow=true");
      cy.window().then((win) => {
        win.document.querySelector('[data-cy="loading-state"]').style.display =
          "block";
        win.document.querySelector('[data-cy="employees-grid"]').style.display =
          "none";
      });
      cy.wait(500);
      cy.visualSnapshot("employees-loading-state");
    });
  });
});
