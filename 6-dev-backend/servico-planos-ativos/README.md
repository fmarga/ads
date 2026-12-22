# ServicoPlanosAtivos

Microsserviço que responde rapidamente se uma assinatura está ativa. Não recebe HTTP: consome mensagens da fila `fila_planos_ativos` no RabbitMQ, enviadas pelo API Gateway. Não tem banco de dados: mantém uma cache em memória com a data até a qual cada assinatura consultada é válida.

Faz parte do Sistema de Controle de Planos de Operadora. Para executar o sistema completo, veja o `README.md` da pasta acima.

## Como funciona a consulta

1. Se a assinatura está na cache, a resposta sai dela, sem consultar outro serviço.
2. Se não está, o serviço pergunta ao ServicoGestao, guarda a data na cache e responde.
3. Uma assinatura inexistente responde `false` e não entra na cache.

A cada consulta, a data guardada é comparada com a data atual, então uma assinatura que deixa de ser paga passa a responder `false` mesmo sem sair da cache.

## Mensagens e eventos

| Tipo                | Nome                                | Descrição                                                 |
| ------------------- | ----------------------------------- | --------------------------------------------------------- |
| Requisição recebida | `consultarPlanoAtivo`               | Responde `true` ou `false`                                |
| Requisição enviada  | `consultarAssinatura`               | Busca no ServicoGestao a assinatura que não está na cache |
| Evento recebido     | `PagamentoPlanoServicoPlanosAtivos` | Remove a assinatura paga da cache                         |

Os logs mostram se cada resposta veio da cache ou do ServicoGestao:

```bash
docker compose logs -f servico-planos-ativos
```

## Testes

```bash
npm install
npm test
```

## Estrutura

```
src/
├── domain/            ServicoPlanoAtivo (regra de assinatura ativa)
├── application/       ConsultarPlanoAtivo_UC, RemoverDaCache_UC e contratos
│                      (ICacheAssinaturas, IServicoGestao)
└── adaptInterface/
    ├── cache/         cache em memória
    ├── controllers/   PlanosAtivosController (@MessagePattern e @EventPattern)
    ├── filters/       HttpParaRpcFilter
    └── mensageria/    consulta ao ServicoGestao pelo RabbitMQ
```
