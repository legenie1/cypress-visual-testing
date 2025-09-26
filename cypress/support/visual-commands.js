// Visual testing specific commands

// Take a full page screenshot with consistent naming
Cypress.Commands.add("visualSnapshot", (name, options = {}) => {
  // Wait for any animations to complete
  cy.wait(300);

  // Ensure consistent state
  cy.get("body").should("be.visible");

  const snapshotName = `${Cypress.spec.name.replace(".cy.js", "")}-${name}`;

  cy.matchImageSnapshot(snapshotName, {
    capture: "viewport",
    threshold: 0.1,
    thresholdType: "percent",
    ...options,
  });
});

Cypress.Commands.add(
  "visualSnapshotElement",
  (selector, name, options = {}) => {
    cy.get(selector).should("be.visible");
    cy.wait(200);

    cy.get(selector).matchImageSnapshot(`${name}-element`, {
      threshold: 0.1,
      thresholdType: "percent",
      ...options,
    });
  }
);

// Compare before/after states
Cypress.Commands.add("compareVisualStates", (name, action, options = {}) => {
  // Take before screenshot
  cy.visualSnapshot(`${name}-before`, options);

  // Perform action
  action();

  // Wait for changes to apply
  cy.wait(500);

  // Take after screenshot
  cy.visualSnapshot(`${name}-after`, options);
});

// Test responsive design at different viewports
Cypress.Commands.add(
  "testResponsiveVisual",
  (
    name,
    viewports = [
      { width: 375, height: 667, device: "mobile" },
      { width: 768, height: 1024, device: "tablet" },
      { width: 1280, height: 720, device: "desktop" },
    ]
  ) => {
    viewports.forEach((viewport) => {
      cy.viewport(viewport.width, viewport.height);
      cy.wait(300);
      cy.visualSnapshot(`${name}-${viewport.device}`);
    });

    // Reset to default
    cy.viewport(1280, 720);
  }
);
