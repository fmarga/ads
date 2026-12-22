import { AssinaturaModel } from '../domain/entities/assinatura.model.js';

// Assinatura completa, com todos os atributos, devolvida ao criar uma assinatura
export interface AssinaturaDTO {
  codigo: number;
  codPlano: number;
  codCli: number;
  inicioFidelidade: Date;
  fimFidelidade: Date;
  dataUltimoPagamento: Date;
  custoFinal: number;
  descricao: string;
}

// Monta o DTO completo a partir do model
export function criaAssinaturaDTO(assinatura: AssinaturaModel): AssinaturaDTO {
  return {
    codigo: assinatura.codigo,
    codPlano: assinatura.codPlano,
    codCli: assinatura.codCli,
    inicioFidelidade: assinatura.inicioFidelidade,
    fimFidelidade: assinatura.fimFidelidade,
    dataUltimoPagamento: assinatura.dataUltimoPagamento,
    custoFinal: assinatura.custoFinal,
    descricao: assinatura.descricao,
  };
}
