// Login command for authentication tests
Cypress.Commands.add('login', (email = 'admin@example.com', password = 'password123') => {
  cy.visit('/login')
  cy.get('[data-cy="email-input"]').type(email)
  cy.get('[data-cy="password-input"]').type(password)
  cy.get('[data-cy="login-button"]').click()
})

// Wait for page to be fully loaded
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible')
  cy.wait(500) // Small wait to ensure animations complete
})

// Custom command to simulate slow network for loading states
Cypress.Commands.add('simulateSlowNetwork', () => {
  cy.intercept('**/*', (req) => {
    req.reply((res) => {
      res.delay(1000)
    })
  })
})

// Command to create test employee data
Cypress.Commands.add('createTestEmployee', (employee = {}) => {
  const defaultEmployee = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    position: 'Software Developer',
    department: 'Engineering',
    ...employee
  }
  
  cy.window().then((win) => {
    win.testData = win.testData || {}
    win.testData.employees = win.testData.employees || []
    win.testData.employees.push(defaultEmployee)
  })
})