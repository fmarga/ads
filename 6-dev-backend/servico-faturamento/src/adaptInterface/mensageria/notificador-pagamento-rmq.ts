import { Inject, Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  INotificadorPagamento,
  PagamentoEvento,
} from '../../application/notificador-pagamento.js';

// Publica os eventos de pagamento definidos na especificação, um para cada serviço interessado
@Injectable()
export class NotificadorPagamentoRMQ
  extends INotificadorPagamento
  implements OnApplicationBootstrap
{
  constructor(
    @Inject('SERVICO_GESTAO') private readonly gestao: ClientProxy,
    @Inject('SERVICO_PLANOS_ATIVOS') private readonly planosAtivos: ClientProxy,
  ) {
    super();
  }

  async onApplicationBootstrap(): Promise<void> {
    await this.gestao.connect();
    await this.planosAtivos.connect();
  }

  notificaPagamento(evento: PagamentoEvento): void {
    this.gestao.emit('PagamentoPlanoServicoGestao', evento);
    this.planosAtivos.emit('PagamentoPlanoServicoPlanosAtivos', evento);
  }
}
