# ADS — Análise e Desenvolvimento de Sistemas PUCRS

Repositório com os códigos desenvolvidos ao longo da graduação em Análise e Desenvolvimento de Sistemas na PUCRS.

Cada pasta corresponde ao projeto desenvolvido em uma disciplina do curso, com o prefixo numérico indicando o trimestre em que a matéria foi cursada.

## Projetos

### [1-logica-de-programacao](1-logica-de-programacao/) — Lógica de Programação (1º trimestre)

Análise de dados meteorológicos em **Python**. O programa lê um arquivo CSV com registros históricos de clima (precipitação, temperaturas, insolação, umidade e vento), organiza os dados em dicionários e permite consultas por período, cálculo de médias e identificação de valores extremos, além de gerar gráficos com **matplotlib**.

### [3-poo](3-poo/) — Programação Orientada a Objetos (3º trimestre)

Sistema de controle de estacionamento em **Node.js**, executado via terminal (CLI). Permite cadastrar clientes (estudante, professor, empresa e avulso), registrar entrada e saída de veículos e calcular cobranças com regras diferenciadas por tipo de cliente. Aplica os pilares de POO: **herança**, **encapsulamento**, **polimorfismo** e interfaces simuladas com `bycontract`.

### [3-sistemas-web](3-sistemas-web/) — Sistemas Web (3º trimestre)

Site do **Petshop da Bisteca**, desenvolvido com **HTML5, CSS3, Bootstrap 5 e JavaScript**. Conta com páginas de home, sobre, produtos (carrosséis por categoria), serviços e contato, incluindo formulário de agendamento com validações em JavaScript (bloqueio de datas passadas, validação de horários por dia da semana e confirmação com redirecionamento automático).

### [5-dev-frontend](5-dev-frontend/) — Desenvolvimento de Sistemas Frontend (5º trimestre)

**Série Journal**, aplicação em **React** para catalogar séries assistidas. Permite cadastrar, listar, buscar, editar e excluir séries, com validação de formulários e persistência por uma API REST em Node.js.

### [6-dev-backend](6-dev-backend/) — Desenvolvimento de Sistemas Backend (6º trimestre)

Sistema de controle de planos de operadora com **NestJS**, organizado em microsserviços para gestão, faturamento e consulta de assinaturas ativas. Um API Gateway recebe as requisições e os serviços se comunicam por **RabbitMQ**.

## Tecnologias utilizadas

| Tecnologia | Onde é utilizada |
|------------|------------------|
| **Python** (matplotlib) | Análise de dados meteorológicos e geração de gráficos |
| **JavaScript / Node.js** | Sistema de estacionamento (CLI) e interatividade do site do petshop |
| **HTML5 e CSS3** | Estrutura e estilização das páginas do sistema web |
| **Bootstrap 5** | Layout responsivo e componentes (navbar, modal, carrosséis) |
| **React, Vite e Material UI** | Interface do catálogo de séries |
| **TypeScript e NestJS** | Microsserviços de gestão de planos |
| **RabbitMQ, SQLite e Docker** | Comunicação, armazenamento e execução dos serviços de backend |
| **Vitest e Testing Library** | Testes automatizados dos projetos de frontend e backend |
| **Git / GitHub** | Versionamento e publicação dos projetos (GitHub Pages) |

---

📌 Repositório em constante atualização conforme o avanço no curso.
