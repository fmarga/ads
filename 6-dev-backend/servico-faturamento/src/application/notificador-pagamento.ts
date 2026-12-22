// dados de um pagamento, como definidos para os eventos na specificação
export interface PagamentoEvento {
  dia: number;
  mes: number;
  ano: number;
  codAss: number;
  valorPago: number;
}

// avisa os outros serviços que um pagamento foi registrado
export abstract class INotificadorPagamento {
  abstract notificaPagamento(evento: PagamentoEvento): void;
}
