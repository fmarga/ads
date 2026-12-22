import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PlanosAtivosController } from './adaptInterface/controllers/planos-ativos.controller.js';
import { ICacheAssinaturas } from './application/cache-assinaturas.js';
import { CacheAssinaturasMemoria } from './adaptInterface/cache/cache-assinaturas-memoria.js';
import { IServicoGestao } from './application/servico-gestao.js';
import { ServicoGestaoRMQ } from './adaptInterface/mensageria/servico-gestao-rmq.js';
import { ServicoPlanoAtivo } from './domain/services/plano-ativo.service.js';
import { ConsultarPlanoAtivo_UC } from './application/consultar-plano-ativo.uc.js';
import { RemoverDaCache_UC } from './application/remover-da-cache.uc.js';

const RABBITMQ_URL =
  process.env.RABBITMQ_URL ?? 'amqp://admin:admin@localhost:5672';
@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'SERVICO_GESTAO',
        transport: Transport.RMQ,
        options: { urls: [RABBITMQ_URL], queue: 'fila_gestao' },
      },
    ]),
  ],
  controllers: [PlanosAtivosController],
  providers: [
    { provide: ICacheAssinaturas, useClass: CacheAssinaturasMemoria },
    { provide: IServicoGestao, useClass: ServicoGestaoRMQ },
    ServicoPlanoAtivo,
    ConsultarPlanoAtivo_UC,
    RemoverDaCache_UC,
  ],
})
export class AppModule {}
