import { Injectable, NotFoundException } from '@nestjs/common';
import { IAssinaturaRepository } from '../domain/repositories/assinatura.repository.js';
import { ServicoAssinatura } from '../domain/services/assinatura.service.js';

// dados do evento de pagamento, como definidos na especificação
export interface PagamentoEvento {
  dia: number;
  mes: number;
  ano: number;
  codAss: number;
  valorPago: number;
}

// Caso de uso: registrar na assinatura um pagamento recebido do ServicoFaturamento
@Injectable()
export class RegistrarPagamentoAssinatura_UC {
  constructor(
    private readonly assinaturaRepository: IAssinaturaRepository,
    private readonly servicoAssinatura: ServicoAssinatura,
  ) {}

  async run(evento: PagamentoEvento): Promise<void> {
    const assinatura = await this.assinaturaRepository.consultaPorCodigo(
      evento.codAss,
    );
    if (!assinatura) {
      throw new NotFoundException(`Assinatura ${evento.codAss} não encontrada`);
    }
    const dataPagamento = new Date(
      Date.UTC(evento.ano, evento.mes - 1, evento.dia),
    );
    if (this.servicoAssinatura.registraPagamento(assinatura, dataPagamento)) {
      await this.assinaturaRepository.atualiza(assinatura);
    }
  }
}
