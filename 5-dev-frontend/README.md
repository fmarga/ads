# Série Journal — Repositório de Séries Assistidas

Projeto da disciplina de Desenvolvimento de Sistemas Frontend do curso de Análise e Desenvolvimento de Sistemas — PUCRS, 5º trimestre.

## Objetivo

Desenvolver uma aplicação web para catalogar séries assistidas, com operações de cadastro, consulta, edição e exclusão integradas a uma API REST.

## Funcionalidades

- Listagem de séries e busca por título
- Cadastro e edição com validação dos campos obrigatórios
- Exclusão com confirmação
- Navegação entre as páginas inicial, sobre, cadastro e listagem
- Persistência pela API, com mensagens de carregamento e erro

## Pré-requisitos

- Node.js 20.19 ou superior
- Portas 5000 e 5173 disponíveis

## Como executar

Na pasta `5-dev-frontend`, instale e inicie a API:

```bash
cd serieJournal-api
npm install
npm start
```

Em outro terminal, na pasta `5-dev-frontend`, instale e inicie a aplicação:

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`. A aplicação usa a API em `http://localhost:5000`.

## Estrutura do Projeto

```text
5-dev-frontend/
├── src/                 # Páginas, componentes, serviços e testes
├── public/              # Arquivos públicos
├── docs/screenshots/    # Imagens das telas
├── serieJournal-api/    # API REST de séries
├── package.json
└── README.md
```

## Testes

Na pasta `5-dev-frontend`, execute `npm run test:run` para rodar os testes uma vez. Use `npm test` para executá-los em modo de observação.

## Telas

![Página inicial](docs/screenshots/home.png)
![Listagem de séries](docs/screenshots/list.png)
![Cadastro de série](docs/screenshots/register.png)
![Validação do formulário](docs/screenshots/register-error.png)
![Edição de série](docs/screenshots/edit.png)

## Tecnologias

- React, Vite e React Router
- Material UI e Axios
- Node.js e Express na API
- Vitest e Testing Library
