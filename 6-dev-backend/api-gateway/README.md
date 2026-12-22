# API Gateway

Única porta de entrada HTTP do sistema, em `http://localhost:3000`. Valida os parâmetros de cada requisição e a repassa, como mensagem, para a fila do serviço responsável no RabbitMQ. Não tem regras de negócio nem banco de dados.

Faz parte do Sistema de Controle de Planos de Operadora. Para executar o sistema completo, veja o `README.md` da pasta acima.

## Rotas

| Rota HTTP                                | Serviço             | Mensagem                   |
| ---------------------------------------- | ------------------- | -------------------------- |
| `GET /gestao/clientes`                   | ServicoGestao       | `listarClientes`           |
| `GET /gestao/planos`                     | ServicoGestao       | `listarPlanos`             |
| `POST /gestao/assinaturas`               | ServicoGestao       | `criarAssinatura`          |
| `PATCH /gestao/planos/:idplano`          | ServicoGestao       | `atualizarCustoPlano`      |
| `GET /gestao/assinaturas/:tipo`          | ServicoGestao       | `listarAssinaturasTipo`    |
| `GET /gestao/assinaturascliente/:codcli` | ServicoGestao       | `listarAssinaturasCliente` |
| `GET /gestao/assinaturasplano/:codplano` | ServicoGestao       | `listarAssinaturasPlano`   |
| `POST /registrarpagamento`               | ServicoFaturamento  | `registrarPagamento`       |
| `GET /planosativos/:codass`              | ServicoPlanosAtivos | `consultarPlanoAtivo`      |

## Tratamento de erros

- Parâmetros inválidos (por exemplo, um código que não é número) são recusados com 400, sem chegar aos serviços.
- Os erros dos serviços, como 404, chegam ao cliente com o status original (`RpcParaHttpFilter`).
- Se um serviço não responder em 5 segundos, a resposta é 504 (`TimeoutInterceptor`).

## Estrutura

```
src/
├── gestao/            rotas do ServicoGestao
├── faturamento/       rota do ServicoFaturamento
├── planos-ativos/     rota do ServicoPlanosAtivos
├── filters/           RpcParaHttpFilter
└── interceptors/      TimeoutInterceptor
```
