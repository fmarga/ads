import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegistrarPagamento_UC } from '../../application/registrar-pagamento.uc.js';
import type { PagamentoEvento } from '../../application/notificador-pagamento.js';

// mensagens do ServicoFaturamento, recebidas pelo RabbitMQ
@Controller()
export class FaturamentoController {
  constructor(private readonly registrarPagamentoUC: RegistrarPagamento_UC) {}

  @MessagePattern('registrarPagamento')
  async registrarPagamento(
    @Payload() dados: PagamentoEvento,
  ): Promise<boolean> {
    await this.registrarPagamentoUC.run(dados);
    return true;
  }
}
