// cypress/support/commands.js
// Example custom command (JavaScript)
Cypress.Commands.add('login', (email, password) => {
  cy.get('input[name=email]').type(email)
  cy.get('input[name=password]').type(password)
  cy.get('button[type=submit]').click()
})
