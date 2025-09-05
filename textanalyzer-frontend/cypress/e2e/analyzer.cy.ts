/// <reference types="cypress" />

describe('Text Analyzer App', () => {
  it('keeps previous outputs visible', () => {
    cy.visit('/');

    // Ensure offline mode by default
    cy.contains('Mode: Offline (Local)');

    cy.get('textarea#inputText').type('hello world');
    cy.contains('button', 'Analyze').click();

    cy.get('[data-testid="results"] .card').should('have.length', 1);

    cy.get('textarea#inputText').clear().type('another line');
    cy.contains('button', 'Analyze').click();

    cy.get('[data-testid="results"] .card').should('have.length', 2);
  });
});
