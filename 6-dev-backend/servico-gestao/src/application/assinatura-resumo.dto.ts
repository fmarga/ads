import {
  AssinaturaModel,
  StatusAssinatura,
} from '../domain/entities/assinatura.model.js';

// Resumo de uma assinatura, devolvido pelas consultas de assinaturas
export interface AssinaturaResumoDTO {
  codigo: number;
  codCli: number;
  codPlano: number;
  dataInicio: Date;
  dataFim: Date;
  status: StatusAssinatura;
}

// Monta o resumo a partir do model, do fim da validade e do status calculado pelo domínio
export function criaAssinaturaResumoDTO(
  assinatura: AssinaturaModel,
  fimValidade: Date,
  status: StatusAssinatura,
): AssinaturaResumoDTO {
  return {
    codigo: assinatura.codigo,
    codCli: assinatura.codCli,
    codPlano: assinatura.codPlano,
    dataInicio: assinatura.inicioFidelidade,
    dataFim: fimValidade,
    status: status,
  };
}
