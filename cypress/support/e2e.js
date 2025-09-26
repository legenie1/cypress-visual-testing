import "./commands";
import "./visual-commands";

import {addMatchImageSnapshotCommand} from '@simonsmith/cypress-image-snapshot/command'

addMatchImageSnapshotCommand()

addMatchImageSnapshotCommand({
  failureThreshold: 0.2,
})

beforeEach(() => {
  cy.viewport(1280, 720);

  // Wait for fonts and images to load
  cy.document().then((doc) => {
    return new Cypress.Promise((resolve) => {
      if (doc.readyState === "complete") {
        resolve();
      } else {
        doc.addEventListener("DOMContentLoaded", resolve);
      }
    });
  });
});
