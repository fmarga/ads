# Sistema de Controle de Planos de Operadora

Projeto da disciplina de Desenvolvimento de Sistemas Backend do curso de Análise e Desenvolvimento de Sistemas — PUCRS, 6º trimestre.

## Objetivo

Desenvolver um sistema de controle de planos de operadora com microsserviços que se comunicam por mensagens e são acessados por um API Gateway.

## Funcionalidades

- Gestão de clientes, planos e assinaturas
- Registro de pagamentos
- Consulta de assinaturas ativas com cache em memória
- Comunicação entre serviços por RabbitMQ

## Estrutura do Projeto

| Pasta ou arquivo | Descrição |
|-----------------|-----------|
| `api-gateway/` | Porta de entrada HTTP do sistema |
| `servico-gestao/` | Gestão de clientes, planos e assinaturas com SQLite |
| `servico-faturamento/` | Registro de pagamentos com SQLite |
| `servico-planos-ativos/` | Consulta de assinaturas ativas com cache em memória |
| `docker-compose.yaml` | Configuração dos serviços e do RabbitMQ |
| `margarete_freitas_Desenvolvimento_de_Sistemas_backend_Fase-2.postman_collection.json` | Requisições para testar a API |
| `margarete_freitas_relatorio.pdf` | Arquitetura, diagramas e decisões do projeto |

## Pré-requisitos

- Docker Desktop em execução
- Portas 3000, 5672 e 15672 disponíveis

## Como executar

Na pasta `6-dev-backend`, execute:

```bash
docker compose up -d --build
docker compose ps
```

Os cinco containers devem estar em execução e o RabbitMQ deve aparecer como `healthy`.

- API: `http://localhost:3000`
- Painel do RabbitMQ: `http://localhost:15672` (usuário e senha: `admin`)

Para parar os serviços, execute `docker compose down`. Os bancos SQLite são armazenados nos containers; removê-los com esse comando pode apagar os dados.

## Como testar

Importe a coleção Postman incluída no projeto. As requisições são enviadas ao gateway em `http://localhost:3000`.

## Tecnologias

- Node.js, TypeScript e NestJS
- RabbitMQ
- SQLite
- Docker e Docker Compose
- Postman
