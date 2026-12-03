/// <reference types="cypress" />

describe('Home - Hub de Leitura', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve abrir a página inicial com sucesso', () => {
    cy.location('pathname').should('eq', '/');
    cy.get('body').should('be.visible');
  });

  it('deve exibir os botões principais', () => {
    cy.contains('Explorar Catálogo').should('be.visible');
    cy.contains('Criar Conta Grátis').should('be.visible');
  });

  it('deve acessar o catálogo ao clicar em Explorar Catálogo', () => {
    cy.contains('Explorar Catálogo').click();
    cy.url().should('include', '/catalog.html');
    cy.get('input[placeholder*="Buscar por título"]').should('be.visible');
  });
});
