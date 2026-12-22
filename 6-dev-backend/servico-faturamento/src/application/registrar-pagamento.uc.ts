import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { IPagamentoRepository } from '../domain/repositories/pagamento.repository.js';
import { IServicoGestao } from './servico-gestao.js';
import {
  INotificadorPagamento,
  PagamentoEvento,
} from './notificador-pagamento.js';

// Caso de uso: registrar o pagamento de uma assinatura e notificar os serviços interessados
@Injectable()
export class RegistrarPagamento_UC {
  constructor(
    private readonly pagamentoRepository: IPagamentoRepository,
    private readonly servicoGestao: IServicoGestao,
    private readonly notificador: INotificadorPagamento,
  ) {}

  async run(dados: PagamentoEvento): Promise<void> {
    const { dia, mes, ano, codAss, valorPago } = dados;

    // Date.UTC evita que o fuso horário mude o dia do pagamento
    const dataPagamento = new Date(Date.UTC(ano, mes - 1, dia));

    if (
      dataPagamento.getUTCFullYear() !== ano ||
      dataPagamento.getUTCMonth() !== mes - 1 ||
      dataPagamento.getUTCDate() !== dia
    ) {
      throw new BadRequestException(`Data ${dia}/${mes}/${ano} inválida`);
    }

    if (!(await this.servicoGestao.assinaturaExiste(codAss))) {
      throw new NotFoundException(`Assinatura ${codAss} não encontrada`);
    }

    await this.pagamentoRepository.cadastra({
      codAss,
      valorPago,
      dataPagamento,
    });
    this.notificador.notificaPagamento(dados);
  }
}
