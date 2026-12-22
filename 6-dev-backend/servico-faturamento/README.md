# ServicoFaturamento

Microsserviço que registra os pagamentos das assinaturas. Não recebe HTTP: consome mensagens da fila `fila_faturamento` no RabbitMQ, enviadas pelo API Gateway. Os pagamentos ficam em um banco SQLite próprio (`faturamento.sqlite`).

Faz parte do Sistema de Controle de Planos de Operadora. Para executar o sistema completo, veja o `README.md` da pasta acima.

## Mensagens e eventos

| Tipo                | Nome                                | Descrição                                                                |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------ |
| Requisição recebida | `registrarPagamento`                | Valida a data, confere a assinatura no ServicoGestao e grava o pagamento |
| Requisição enviada  | `consultarAssinatura`               | Pergunta ao ServicoGestao se a assinatura existe                         |
| Evento publicado    | `PagamentoPlanoServicoGestao`       | Avisa o ServicoGestao para atualizar a data do último pagamento          |
| Evento publicado    | `PagamentoPlanoServicoPlanosAtivos` | Avisa o ServicoPlanosAtivos para remover a assinatura da cache           |

Respostas de erro: 400 para data inválida, 404 se a assinatura não existir e 503 se o ServicoGestao não responder em 3 segundos.

## Estrutura

```
src/
├── domain/            PagamentoModel e contrato do repositório
├── application/       RegistrarPagamento_UC e contratos de comunicação
│                      (IServicoGestao, INotificadorPagamento)
└── adaptInterface/
    ├── controllers/   FaturamentoController (@MessagePattern)
    ├── filters/       HttpParaRpcFilter
    ├── mensageria/    implementações dos contratos com o RabbitMQ
    └── persistence/   entidade TypeORM e repositório
```
