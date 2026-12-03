# Automação de testes E2E com Cypress – Hub de Leitura

Projeto de automação de testes de interface (UI) do sistema **Hub de Leitura**, desenvolvido no curso de Engenharia de Qualidade de Software da EBAC.

## Tecnologias
- [Cypress](https://www.cypress.io/) 16
- Node.js
- JavaScript

## Cenários automatizados

| Arquivo | Funcionalidade | Cenários |
|---|---|---|
| `home.cy.js` | Página inicial | Abertura da página, botões principais e navegação para o catálogo |
| `contato.cy.js` | Formulário de contato | Envio com sucesso e 4 cenários negativos (cada campo obrigatório vazio) |
| `pre-cadastro.cy.js` | Cadastro de usuário | Cadastro com e-mail dinâmico (`Date.now()`) e redirecionamento ao dashboard; 5 cenários negativos |

**Total:** 14 testes, positivos e negativos, com massa de dados fictícios.

## Pré-requisitos
- Node.js instalado
- Projeto **Hub de Leitura** (fornecido pela EBAC) rodando em `http://localhost:3000`

## Como executar

1. Clone o repositório:
```bash
git clone https://github.com/AmandaEloysa/automacao-cypress.git
cd automacao-cypress
```

2. Instale as dependências:
```bash
npm install
```

3. Com o Hub de Leitura rodando, execute os testes:
```bash
# Modo interativo
npx cypress open

# Modo headless (terminal)
npx cypress run
```

> No PowerShell do Windows, use `npm.cmd` e `npx.cmd` caso a execução de scripts esteja bloqueada.

## Autora
**Amanda Eloysa** – [LinkedIn](https://www.linkedin.com/in/amanda-eloysa)
