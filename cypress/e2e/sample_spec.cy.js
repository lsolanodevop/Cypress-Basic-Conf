describe('Sample Cypress test', () => {
  it('visits example.cypress.io and checks navigation', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('type').click()
    cy.url().should('include', '/commands/actions')
  })
})
