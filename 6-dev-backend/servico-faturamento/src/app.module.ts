import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pagamento } from './adaptInterface/persistence/entities/pagamento.entity.js';
import { IPagamentoRepository } from './domain/repositories/pagamento.repository.js';
import { PagamentoRepositoryORM } from './adaptInterface/persistence/repositories/pagamento-orm.repository.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FaturamentoController } from './adaptInterface/controllers/faturamento.controller.js';
import { IServicoGestao } from './application/servico-gestao.js';
import { ServicoGestaoRMQ } from './adaptInterface/mensageria/servico-gestao-rmq.js';
import { INotificadorPagamento } from './application/notificador-pagamento.js';
import { NotificadorPagamentoRMQ } from './adaptInterface/mensageria/notificador-pagamento-rmq.js';
import { RegistrarPagamento_UC } from './application/registrar-pagamento.uc.js';

const RABBITMQ_URL =
  process.env.RABBITMQ_URL ?? 'amqp://admin:admin@localhost:5672';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'faturamento.sqlite',
      synchronize: true,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([Pagamento]),
    ClientsModule.register([
      {
        name: 'SERVICO_GESTAO',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_gestao' },
      },
      {
        name: 'SERVICO_PLANOS_ATIVOS',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_planos_ativos' },
      },
    ]),
  ],
  controllers: [FaturamentoController],
  providers: [
    { provide: IPagamentoRepository, useClass: PagamentoRepositoryORM },
    { provide: IServicoGestao, useClass: ServicoGestaoRMQ },
    { provide: INotificadorPagamento, useClass: NotificadorPagamentoRMQ },
    RegistrarPagamento_UC,
  ],
})
export class AppModule {}
