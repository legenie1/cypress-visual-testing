/**
 * Visual Regression Tests - Demo failures to show diff detection
 * Run with: npm run test:visual:update to update snapshots
 */

describe("Visual Regression - Intentional Differences (Demo)", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.waitForPageLoad();
  });

  context("Color Scheme Changes (Demo Failures)", () => {
    it("should detect primary button color changes", () => {
      cy.get('[data-cy="get-started-btn"]').then(($btn) => {
        $btn.css("background-color", "#ef4444");
        $btn.css("border-color", "#dc2626");
      });

      cy.wait(200);
      cy.visualSnapshotElement(
        '[data-cy="get-started-btn"]',
        "button-color-changed",
        {
          threshold: 0.05,
        }
      );
    });

    it("should detect navigation bar styling changes", () => {
      cy.get(".navbar").then(($nav) => {
        $nav.css("background-color", "#fbbf24");
        $nav.css("box-shadow", "0 4px 6px -1px rgba(251, 191, 36, 0.3)");
      });

      cy.wait(200);
      cy.visualSnapshotElement(".navbar", "nav-background-changed");
    });
  });

  context("Layout Changes (Demo Failures)", () => {
    it("should detect spacing and padding changes", () => {
      cy.get(".hero-section").then(($hero) => {
        $hero.css("padding", "2rem 0");
        $hero.css("margin-bottom", "1rem");
      });

      cy.get(".cta-buttons").then(($buttons) => {
        $buttons.css("gap", "2rem");
        $buttons.css("flex-direction", "column");
        $buttons.css("align-items", "flex-start");
      });

      cy.wait(300);
      cy.visualSnapshot("layout-spacing-changed");
    });

    it("should detect typography changes", () => {
      cy.get('[data-cy="main-title"]').then(($title) => {
        $title.css("font-size", "2rem");
        $title.css("font-weight", "400");
        $title.css("color", "#6b7280");
        $title.css("font-family", "Georgia, serif");
      });

      cy.wait(200);
      cy.visualSnapshotElement(".hero-section", "typography-changed");
    });
  });

  context("Component State Changes (Demo Failures)", () => {
    it("should detect form field styling changes", () => {
      cy.visit("/login");
      cy.waitForPageLoad();

      cy.get('[data-cy="email-input"]').then(($input) => {
        $input.css("border", "2px solid #ef4444");
        $input.css("background-color", "#fef2f2");
        $input.css("border-radius", "16px");
      });

      cy.get('[data-cy="password-input"]').then(($input) => {
        $input.css("border", "2px solid #ef4444");
        $input.css("background-color", "#fef2f2");
        $input.css("border-radius", "16px");
      });

      cy.wait(200);
      cy.visualSnapshotElement(
        '[data-cy="login-form"]',
        "form-styling-changed"
      );
    });

    it("should detect card component changes", () => {
      cy.get(".feature-card").each(($card) => {
        cy.wrap($card).then(($el) => {
          $el.css(
            "background",
            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          );
          $el.css("color", "white");
          $el.css("transform", "rotate(-2deg)");
          $el.css("box-shadow", "0 20px 25px -5px rgba(0, 0, 0, 0.3)");
        });
      });

      cy.wait(300);
      cy.visualSnapshotElement(".features-grid", "cards-styling-changed");
    });
  });

  context("Animation and Transition Changes", () => {
    it("should detect hover effect changes", () => {
      cy.get('[data-cy="login-feature"]').then(($card) => {
        $card.css("transform", "scale(1.1) rotate(5deg)");
        $card.css("background", "#f59e0b");
        $card.css("color", "white");
        $card.css("box-shadow", "0 25px 50px -12px rgba(245, 158, 11, 0.5)");
      });

      cy.wait(300);
      cy.visualSnapshotElement(
        '[data-cy="login-feature"]',
        "hover-effect-changed"
      );
    });
  });

  context("Responsive Design Changes", () => {
    it("should detect mobile layout changes", () => {
      cy.viewport(375, 667);

      cy.get(".navbar").then(($nav) => {
        $nav.css("flex-direction", "column");
        $nav.css("padding", "0.5rem");
        $nav.css("background", "#1f2937");
      });

      cy.get(".nav-links").then(($links) => {
        $links.css("margin-top", "1rem");
        $links.css("flex-direction", "column");
        $links.css("width", "100%");
      });

      cy.get(".nav-link").then(($link) => {
        $link.css("color", "white");
        $link.css("padding", "0.75rem");
        $link.css("text-align", "center");
      });

      cy.wait(300);
      cy.visualSnapshot("mobile-nav-changed");
    });
  });

  context("Content Changes", () => {
    it("should detect text content modifications", () => {
      cy.get('[data-cy="main-title"]').then(($title) => {
        $title.text("UPDATED: Advanced Visual Testing Demo");
      });

      cy.get('[data-cy="main-description"]').then(($desc) => {
        $desc.text(
          "This application has been MODIFIED to demonstrate how Cypress catches visual changes in your applications!"
        );
      });

      cy.get('[data-cy="get-started-btn"]').then(($btn) => {
        $btn.text("Start Testing Now!");
      });

      cy.wait(200);
      cy.visualSnapshotElement(".hero-section", "content-text-changed");
    });
  });

  context("Error State Changes", () => {
    it("should detect error styling differences", () => {
      cy.visit("/login");
      cy.waitForPageLoad();

      cy.get('[data-cy="login-card"]').then(($card) => {
        $card.css("border", "2px solid #ef4444");
        $card.css("background", "#fef2f2");
      });

      cy.get('[data-cy="email-input"]').then(($input) => {
        $input.css("border-color", "#ef4444");
        $input.after(
          '<span class="demo-error" style="color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;">Please enter a valid email address</span>'
        );
      });

      cy.wait(200);
      cy.visualSnapshotElement('[data-cy="login-card"]', "error-state-added");
    });
  });

  // Helper test to reset changes (run this after demo)
  context("Reset Demo Changes", () => {
    it("should capture original state for comparison", () => {
      cy.visualSnapshot("original-home-page");

      cy.visit("/login");
      cy.waitForPageLoad();
      cy.visualSnapshot("original-login-page");

      cy.visit("/employees");
      cy.waitForPageLoad();
      cy.visualSnapshot("original-employees-page");
    });
  });
});
