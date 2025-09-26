# Cypress Visual Regression Testing Demo

A comprehensive demonstration project showcasing Cypress visual regression testing capabilities with real-world examples and best practices.

## 🎯 Project Overview

This project demonstrates how to implement and use visual regression testing with Cypress for catching unintended UI changes. It includes a complete demo application with login, signup, and employee management features, along with comprehensive visual test suites.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Start the preview server
npm run preview
```

The application will be available at `http://localhost:4173`

## 🧪 Running Visual Tests

### Interactive Mode (Development)

```bash
# Open Cypress Test Runner for visual tests
npm run test:visual:interactive

# Open all tests
npm run cy:open
```

### Headless Mode (CI/CD)

```bash
# Run all visual tests
npm run test:visual

# Run all Cypress tests
npm run cy:run
```

### Updating Snapshots

```bash
# Update baseline snapshots (run after intentional UI changes)
npm run test:visual:update

# Clean old snapshots
npm run clean:snapshots
```

## 📁 Project Structure

```
cypress/
├── e2e/
│   ├── visual/                     # Visual regression tests
│   │   ├── 01-static-pages.visual.cy.js      # Static page tests
│   │   ├── 02-dynamic-interactions.visual.cy.js  # Interactive element tests
│   │   └── 03-intentional-differences.visual.cy.js  # Demo failures
│   └── functional/                 # Traditional functional tests
│       └── authentication.cy.js
├── support/
│   ├── e2e.js                     # Global configuration
│   ├── commands.js                # Custom commands
│   └── visual-commands.js         # Visual testing commands
├── snapshots/                     # Baseline images (auto-generated)
│   ├── visual/                    # Organized by test suite
│   └── __diff_output__/           # Diff images when tests fail
└── cypress.config.ts              # Cypress configuration

src/
├── main.js                        # Demo application logic
├── styles/
│   └── main.css                   # Application styles
└── index.html                     # Main HTML file
```

## 🎨 Demo Application Features

The demo application includes:

### 1. **Home Page**

- Hero section with call-to-action buttons
- Feature cards with hover effects
- Responsive navigation

### 2. **Login Page**

- Authentication form
- Loading states
- Success/error feedback

### 3. **Signup Page**

- Multi-step form with progress indicators
- Password strength indicator
- Form validation

### 4. **Employee Management**

- CRUD operations
- Search and filtering
- Modal dialogs
- Employee cards with hover states

## 📸 Visual Test Categories

### Static Page Tests (`01-static-pages.visual.cy.js`)

Tests static elements that don't change:

- Page layouts
- Component styling
- Typography
- Color schemes
- Responsive designs

**Example:**

```javascript
it("should match the home page layout", () => {
  cy.visit("/");
  cy.waitForPageLoad();
  cy.visualSnapshot("home-page-full");
});
```

### Dynamic Interaction Tests (`02-dynamic-interactions.visual.cy.js`)

Tests interactive elements and state changes:

- Hover effects
- Form interactions
- Modal dialogs
- Loading states
- Animations

**Example:**

```javascript
it("should capture button hover states", () => {
  cy.get('[data-cy="get-started-btn"]').should("be.visible");
  cy.visualSnapshotElement(".cta-buttons", "buttons-normal-state");

  cy.get('[data-cy="get-started-btn"]').trigger("mouseover");
  cy.wait(200);
  cy.visualSnapshotElement(".cta-buttons", "buttons-hover-state");
});
```

### Intentional Differences Demo (`03-intentional-differences.visual.cy.js`)

Demonstrates how visual tests catch changes:

- Color scheme modifications
- Layout changes
- Typography updates
- Component styling alterations

**Perfect for presentations!** These tests intentionally fail to show diff detection.

## 🛠️ Custom Commands

### Visual Testing Commands

```javascript
// Take full viewport screenshot
cy.visualSnapshot("test-name");

// Take element screenshot
cy.visualSnapshotElement("#selector", "element-name");

// Compare before/after states
cy.compareVisualStates("interaction-name", () => {
  // Perform action
  cy.get("button").click();
});

// Test responsive designs
cy.testResponsiveVisual("page-name");
```

### Application Commands

```javascript
// Login helper
cy.login("user@example.com", "password");

// Wait for complete page load
cy.waitForPageLoad();

// Create test data
cy.createTestEmployee({ name: "Yves Andre" });
```

## ⚙️ Configuration

### Visual Testing Settings (`cypress.config.js`)

```javascript
env: {
  // Update snapshots instead of comparing
  updateSnapshots: false,

  // Comparison threshold (0-1)
  imageMatchThreshold: 0.1,

  // Fail test on mismatch
  failOnSnapshotDiff: true
}
```

### Viewport and Browser Settings

- Default: 1280x720 (consistent screenshots)
- Mobile testing: 375x667
- Tablet testing: 768x1024

## 📊 Understanding Visual Diffs

When tests fail, Cypress generates three images:

1. **Baseline** (`/snapshots/`): Original expected image
2. **Actual** (`/snapshots/`): Current test result
3. **Diff** (`/snapshots/__diff_output__/`): Highlighted differences

### Reading Diff Images

- **Pink/Red areas**: Pixels that changed
- **Green areas**: New content
- **Yellow areas**: Moved content

## 🚀 CI/CD Integration

### GitHub Actions Example (`.github/workflows/visual-tests.yml`)

```yaml
name: Visual Regression Tests

on: [push, pull_request]

jobs:
  visual-tests:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build application
        run: npm run build

      - name: Run visual tests
        run: npm run test:visual

      - name: Upload screenshots on failure
        uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: visual-diffs
          path: cypress/snapshots/__diff_output__/
```

## 📋 Best Practices

### 1. **Consistent Environment**

- Fixed viewport sizes
- Wait for animations to complete
- Ensure fonts and images are loaded

### 2. **Meaningful Test Names**

```javascript
// Good
cy.visualSnapshot("login-form-with-validation-errors");

// Bad
cy.visualSnapshot("test1");
```

### 3. **Threshold Settings**

- Use `0.1` (10%) for general testing
- Use `0.05` (5%) for precise color testing
- Use `0.2` (20%) for content-heavy pages

### 4. **Snapshot Organization**

- Group related tests in describe blocks
- Use descriptive file names
- Keep snapshots in version control

### 5. **When to Update Snapshots**

- ✅ Intentional design changes
- ✅ New features added
- ✅ Bug fixes that change visuals
- ❌ Random test failures
- ❌ Environment differences

## 🎯 Demo Presentation Flow

### 1. **Show Passing Tests**

Run existing visual tests to show they pass:

```bash
npm run test:visual
```

### 2. **Introduce Changes**

Run the intentional differences tests:

```bash
npx cypress run --spec 'cypress/e2e/visual/03-intentional-differences.visual.cy.js'
```

### 3. **Show Diff Images**

Navigate to `cypress/snapshots/__diff_output__/` to show visual diffs

### 4. **Update Snapshots**

Demonstrate updating baselines:

```bash
npm run test:visual:update
```

### 5. **Show Tests Pass Again**

Run tests again to show they now pass with updated baselines

## 🔧 Troubleshooting

### Common Issues

**Tests fail on different machines:**

- Ensure same operating system
- Use Docker for consistency
- Check font rendering differences

**Flaky tests:**

- Add more wait times
- Ensure animations complete
- Check for async content loading

**Large diff files:**

- Use element snapshots instead of full page
- Increase threshold for content-heavy pages
- Consider excluding dynamic content

### Debug Commands

```bash
# Run single test file
npx cypress run --spec 'cypress/e2e/visual/01-static-pages.visual.cy.js'

# Run with browser visible
npx cypress run --headed --no-exit

# Generate new snapshots only
npm run test:visual:update
```

## 📝 License

MIT License - feel free to use this project for learning and demonstration purposes.

---

**Happy Visual Testing! 🎨📸**
