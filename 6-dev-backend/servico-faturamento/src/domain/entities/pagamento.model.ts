// Pagamento de uma assinatura, como definido na especificação
export class PagamentoModel {
  codigo: number;
  codAss: number;
  valorPago: number;
  dataPagamento: Date;

  constructor(
    codigo: number,
    codAss: number,
    valorPago: number,
    dataPagamento: Date,
  ) {
    this.codigo = codigo;
    this.codAss = codAss;
    this.valorPago = valorPago;
    this.dataPagamento = dataPagamento;
  }
}

// Pagamento ainda não gravado: o código é gerado pelo banco
export type NovoPagamento = Omit<PagamentoModel, 'codigo'>;
