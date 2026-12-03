/// <reference types="cypress" />

describe('Cadastro - Hub de Leitura', () => {

  beforeEach(() => {
    cy.visit('/register.html');
  });

  it('deve cadastrar um usuário com dados válidos', () => {
    const email = `amanda.teste.${Date.now()}@email.com`;

    cy.get('#name').type('Amanda Teste');
    cy.get('#email').type(email);
    cy.get('#password').type('Teste123');
    cy.get('#confirm-password').type('Teste123');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    // Resultado esperado
    cy.location('pathname', { timeout: 5000 }).should('eq', '/dashboard.html');
  });

  it('deve exibir erro quando o nome estiver vazio', () => {
    cy.get('#email').type('teste@email.com');
    cy.get('#password').type('Teste123');
    cy.get('#confirm-password').type('Teste123');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    cy.get('#name').should('have.class', 'is-invalid');
  });

  it('deve exibir erro quando o e-mail estiver vazio', () => {
    cy.get('#name').type('Amanda Teste');
    cy.get('#password').type('Teste123');
    cy.get('#confirm-password').type('Teste123');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    cy.get('#email').should('have.class', 'is-invalid');
  });

  it('deve rejeitar senha com menos de 6 caracteres', () => {
    cy.get('#name').type('Amanda Teste');
    cy.get('#email').type('teste@email.com');
    cy.get('#password').type('12345');
    cy.get('#confirm-password').type('12345');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    cy.get('#password').should('have.class', 'is-invalid');
  });

  it('deve rejeitar senhas diferentes', () => {
    cy.get('#name').type('Amanda Teste');
    cy.get('#email').type('teste@email.com');
    cy.get('#password').type('Teste123');
    cy.get('#confirm-password').type('Outra123');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    cy.get('#confirm-password').should('have.class', 'is-invalid');
  });

  it('deve exigir o aceite dos termos', () => {
    cy.get('#name').type('Amanda Teste');
    cy.get('#email').type('teste@email.com');
    cy.get('#password').type('Teste123');
    cy.get('#confirm-password').type('Teste123');
    cy.get('#register-btn').click();

    cy.get('#terms-agreement').should('have.class', 'is-invalid');
  });

});