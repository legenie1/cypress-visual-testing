/**
 * Functional Tests - Authentication
 *
 * These tests focus on functionality rather than visuals,
 * demonstrating the difference between functional and visual testing.
 */

describe("Authentication Functionality", () => {
  context("Login Form Behavior", () => {
    beforeEach(() => {
      cy.visit("/login");
    });

    it("should display login form elements", () => {
      cy.get('[data-cy="login-title"]').should(
        "contain",
        "Login to Your Account"
      );
      cy.get('[data-cy="email-input"]').should("be.visible");
      cy.get('[data-cy="password-input"]').should("be.visible");
      cy.get('[data-cy="login-button"]').should("be.visible");
    });

    it("should handle form submission", () => {
      cy.get('[data-cy="email-input"]').type("admin@example.com");
      cy.get('[data-cy="password-input"]').type("password123");
      cy.get('[data-cy="login-button"]').click();

      // Should show success message after delay
      cy.get('[data-cy="success-message"]', { timeout: 3000 }).should(
        "be.visible"
      );
      cy.get('[data-cy="success-message"]').should("contain", "Welcome back!");
    });

    it("should handle remember me checkbox", () => {
      cy.get('[data-cy="remember-checkbox"]').should("not.be.checked");
      cy.get('[data-cy="remember-checkbox"]').check();
      cy.get('[data-cy="remember-checkbox"]').should("be.checked");
    });
  });

  context("Signup Form Behavior", () => {
    beforeEach(() => {
      cy.visit("/signup");
    });

    it("should navigate through signup steps", () => {
      // Step 1
      cy.get('[data-step="1"]').should("have.class", "active");
      cy.get('.step-content[data-step="1"]').should("have.class", "active");

      // Fill step 1
      cy.get('[data-cy="first-name-input"]').type("John");
      cy.get('[data-cy="last-name-input"]').type("Doe");
      cy.get('[data-cy="signup-email-input"]').type("john@example.com");

      // Navigate to step 2
      cy.get('[data-cy="next-button"]').click();
      cy.get('[data-step="2"]').should("have.class", "active");

      // Navigate to step 3
      cy.get('[data-cy="signup-password-input"]').type("StrongPass123!");
      cy.get('[data-cy="confirm-password-input"]').type("StrongPass123!");
      cy.get('[data-cy="next-button"]').click();
      cy.get('[data-step="3"]').should("have.class", "active");
    });

    it("should show password strength indicator", () => {
      // Navigate to step 2
      cy.get('[data-cy="next-button"]').click();

      // Test weak password
      cy.get('[data-cy="signup-password-input"]').type("123");
      cy.get(".strength-text").should("contain", "Weak");

      // Test strong password
      cy.get('[data-cy="signup-password-input"]')
        .clear()
        .type("StrongPass123!");
      cy.get(".strength-text").should("contain", "Strong");
    });
  });
});
