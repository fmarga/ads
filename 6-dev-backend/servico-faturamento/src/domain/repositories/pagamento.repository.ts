import { NovoPagamento, PagamentoModel } from '../entities/pagamento.model.js';

// Contrato de acesso aos dados de pagamentos
// O domínio depende deste contrato, e não do banco de dados
export abstract class IPagamentoRepository {
  // Grava m novo pagamento e devolve com o código gerado pelo banco
  abstract cadastra(pagamento: NovoPagamento): Promise<PagamentoModel>;
}
