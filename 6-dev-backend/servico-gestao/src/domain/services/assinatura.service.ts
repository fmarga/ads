import { Injectable } from '@nestjs/common';
import {
  AssinaturaModel,
  NovaAssinatura,
  StatusAssinatura,
  TipoConsultaAssinatura,
} from '../entities/assinatura.model.js';

// Duração da fidelidade, contada a partir do dia da contratação
const DIAS_FIDELIDADE = 365;
const DIAS_VALIDADE_PAGAMENTO = 30;
const UM_DIA_EM_MS = 24 * 60 * 60 * 1000;

// Regras de negócio sobre assinaturas
@Injectable()
export class ServicoAssinatura {
  // Data até a qual o último pagamento mantém a assinatura ativa
  fimValidade(assinatura: AssinaturaModel): Date {
    return new Date(
      assinatura.dataUltimoPagamento.getTime() +
        DIAS_VALIDADE_PAGAMENTO * UM_DIA_EM_MS,
    );
  }

  // Uma assinatura está ativa se foi paga nos últimos 30 dias
  // A fidelidade não influencia, ela define só o valor cobrado
  status(
    assinatura: AssinaturaModel,
    hoje: Date = new Date(),
  ): StatusAssinatura {
    return this.fimValidade(assinatura) > hoje ? 'ATIVO' : 'CANCELADO';
  }

  // Filtra as assinaturas conforme o tipo de consulta pedido
  filtraPorTipo(
    assinaturas: AssinaturaModel[],
    tipo: TipoConsultaAssinatura,
    hoje: Date = new Date(),
  ): AssinaturaModel[] {
    if (tipo === TipoConsultaAssinatura.TODOS) {
      return assinaturas;
    }
    const statusDesejado: StatusAssinatura =
      tipo === TipoConsultaAssinatura.ATIVOS ? 'ATIVO' : 'CANCELADO';
    return assinaturas.filter(
      (assinatura) => this.status(assinatura, hoje) === statusDesejado,
    );
  }

  // Monta uma assinatura nova, que entra em fidelidade a partir de hoje.
  // A contratação conta como o primeiro pagamento
  criaNovaAssinatura(
    codCli: number,
    codPlano: number,
    custoFinal: number,
    descricao: string,
    hoje: Date = new Date(),
  ): NovaAssinatura {
    return {
      codCli: codCli,
      codPlano: codPlano,
      inicioFidelidade: hoje,
      fimFidelidade: new Date(hoje.getTime() + DIAS_FIDELIDADE * UM_DIA_EM_MS),
      dataUltimoPagamento: hoje,
      custoFinal: custoFinal,
      descricao: descricao,
    };
  }

  // registra um pagamento na assinatura, guardando sempre o mais recente.
  // devolve false se o pagamento não for mais novo que o último registrado
  registraPagamento(assinatura: AssinaturaModel, dataPagamento: Date): boolean {
    if (dataPagamento <= assinatura.dataUltimoPagamento) {
      return false;
    }
    assinatura.dataUltimoPagamento = dataPagamento;
    return true;
  }
}
