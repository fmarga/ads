# ServicoGestao

Microsserviço de gestão de clientes, planos e assinaturas. Não recebe HTTP: consome mensagens da fila `fila_gestao` no RabbitMQ, enviadas pelo API Gateway e pelos outros serviços. Os dados ficam em um banco SQLite próprio (`gestao.sqlite`), populado automaticamente na primeira execução com 10 clientes, 5 planos e 5 assinaturas.

Faz parte do Sistema de Controle de Planos de Operadora. Para executar o sistema completo, veja o `README.md` da pasta acima.

## Mensagens e eventos

| Tipo                                | Nome                                                                                                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Requisição e resposta               | `listarClientes`, `listarPlanos`, `listarAssinaturasCliente`, `listarAssinaturasPlano`, `listarAssinaturasTipo`, `atualizarCustoPlano`, `criarAssinatura` |
| Requisição e resposta (uso interno) | `consultarAssinatura`                                                                                                                                     |
| Evento recebido                     | `PagamentoPlanoServicoGestao`: atualiza a data do último pagamento                                                                                        |

Uma assinatura é ATIVO se foi paga nos últimos 30 dias, e CANCELADO caso contrário.

## Testes

```bash
npm install
npm test
```

## Estrutura

```
src/
├── domain/            models, contratos dos repositórios e regras de negócio
├── application/       um caso de uso por mensagem e DTOs
└── adaptInterface/
    ├── controllers/   GestaoController (@MessagePattern e @EventPattern)
    ├── filters/       HttpParaRpcFilter
    └── persistence/   entidades TypeORM, repositórios e seeding
```
