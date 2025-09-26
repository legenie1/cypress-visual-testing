import { defineConfig } from "cypress";
import { addMatchImageSnapshotPlugin } from "@simonsmith/cypress-image-snapshot/plugin";

export default defineConfig({
  e2e: {
    // Base URL for the application
    baseUrl: "http://localhost:4173",

    // Viewport settings for consistent screenshots
    viewportWidth: 1280,
    viewportHeight: 720,

    // Video and screenshot settings
    video: false,
    screenshotOnRunFailure: true,

    // Specify pattern for test files
    specPattern: [
      "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
      "cypress/e2e/visual/**/*.visual.cy.{js,jsx,ts,tsx}",
    ],

    // Setup plugins and tasks
    setupNodeEvents(
      on: Cypress.PluginEvents,
      config: Cypress.PluginConfigOptions
    ) {
      // Import and configure cypress-image-snapshot
      addMatchImageSnapshotPlugin(on);

      // Custom task for logging
      on("task", {
        log(message) {
          console.log(message);
          return null;
        },
      });

      // Handle screenshot comparison failures
      on("after:screenshot", (details) => {
        console.log("Screenshot taken:", details.path);
      });

      return config;
    },

    // Environment variables
    env: {
      // Control snapshot updates
      updateSnapshots: false,
      // Image comparison threshold (0-1, where 0 is exact match)
      imageMatchThreshold: 0.1,
      // Fail test on snapshot mismatch
      failOnSnapshotDiff: true,
    },

    // Retry settings for flaky visual tests
    retries: {
      runMode: 2,
      openMode: 0,
    },
  },
});
