export class AssinaturaModel {
  codigo: number;
  codPlano: number;
  codCli: number;
  inicioFidelidade: Date;
  fimFidelidade: Date;
  dataUltimoPagamento: Date; // Exige pagamento a cada 30 dias e define o status, sem tolerância de atraso
  // Valor com o desconto da fidelidade
  // Quando a fidelidade acaba, o cliente passa a pagar o custoMensal do plano
  custoFinal: number;
  descricao: string; // Critérios usados para definir o valor de custoFinal

  constructor(
    codigo: number,
    codPlano: number,
    codCli: number,
    inicioFidelidade: Date,
    fimFidelidade: Date,
    dataUltimoPagamento: Date,
    custoFinal: number,
    descricao: string,
  ) {
    this.codigo = codigo;
    this.codPlano = codPlano;
    this.codCli = codCli;
    this.inicioFidelidade = inicioFidelidade;
    this.fimFidelidade = fimFidelidade;
    this.dataUltimoPagamento = dataUltimoPagamento;
    this.custoFinal = custoFinal;
    this.descricao = descricao;
  }
}

// Situação de uma assinatura. É calculada, nunca gravada no banco
export type StatusAssinatura = 'ATIVO' | 'CANCELADO';

// Dados de uma assinatura ainda não gravada: o código é gerado pelo banco
export type NovaAssinatura = Omit<AssinaturaModel, 'codigo'>;

// Tipos de consulta aceitos em GET /gestao/assinaturas/:tipo
export enum TipoConsultaAssinatura {
  TODOS = 'TODOS',
  ATIVOS = 'ATIVOS',
  CANCELADOS = 'CANCELADOS',
}
