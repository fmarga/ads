import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GestaoController } from './gestao/gestao.controller.js';
import { FaturamentoController } from './faturamento/faturamento.controller.js';
import { PlanosAtivosController } from './planos-ativos/planos-ativos.controller.js';

const RABBITMQ_URL =
  process.env.RABBITMQ_URL ?? 'amqp://admin:admin@localhost:5672';

@Module({
  imports: [
    // Coexões com os serviços pelo RabbitMQ: uma fila por serviço
    ClientsModule.register([
      {
        name: 'SERVICO_GESTAO',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_gestao' },
      },
      {
        name: 'SERVICO_FATURAMENTO',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_faturamento' },
      },
      {
        name: 'SERVICO_PLANOS_ATIVOS',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_planos_ativos' },
      },
    ]),
  ],
  controllers: [
    GestaoController,
    FaturamentoController,
    PlanosAtivosController,
  ],
})
export class AppModule {}
