# Sistema de Controle de Estacionamento

Projeto da disciplina de Programação Orientada a Objetos — PUCRS, 3º trimestre.

## Descrição

Aplicação de terminal (CLI) que simula o gerenciamento de um estacionamento, permitindo o cadastro de clientes, registro de entrada e saída de veículos, cálculo de cobranças diferenciadas por tipo de cliente e controle de débitos.

## Pré-requisitos

- Node.js (versão 18 ou superior)

## Como executar

1. Executar a aplicação:
    
    (pacote node_modules já importado, não é necessário rodar npm install)

   ```node app.js```

## Funcionalidades

- Cadastro de clientes (Estudante, Professor, Empresa)
- Busca e listagem de clientes
- Cadastro e remoção de placas de veículos
- Registro de entrada e saída de veículos
- Cálculo automático de cobrança conforme tipo de cliente
- Controle de débitos e bloqueio de entrada para inadimplentes
- Desconto de 20% para clientes avulsos frequentes (3+ visitas)

## Regras de negócio por tipo de cliente

| Tipo           | Identificação | Veículos | Cobrança                                          |
|----------------|---------------|----------|----------------------------------------------------|
| Estudante      | CPF           | Máx. 1   | R$10 fixo/dia, debitado do saldo pré-carregado     |
| Professor      | CPF           | Máx. 2   | Gratuito (1 veículo por vez)                       |
| Empresa        | CNPJ          | Ilimitado | R$20/dia + 10% de multa se ultrapassar 1 dia      |
| Cliente Avulso | Placa         | —        | R$5/hora (até 6h), R$15/diária (6h+ no mesmo dia) |

## Conceitos de POO aplicados

- **Herança**: Estudante, Professor e Empresa estendem a classe base Cliente
- **Encapsulamento**: atributos privados com campos privados (#)
- **Polimorfismo**: cada subclasse implementa seu próprio calcularCobranca()
- **Interfaces simuladas**: Cobranca e Desconto definidas com bycontract (typedef)

## Dependências

- prompt-sync — entrada de dados via terminal
- bycontract — validação de tipos e definição de interfaces
- cpf-cnpj-validator — validação de CPF e CNPJ
