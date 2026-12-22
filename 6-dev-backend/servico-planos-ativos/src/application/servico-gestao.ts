// P que o ServicoPlanosAtivos precisa saber do ServicoGestao
export abstract class IServicoGestao {
  // Devolve até quando a assinatura vale (último pagamento + 30 dias), ou null se ela não existir
  abstract consultaFimValidade(codAss: number): Promise<Date | null>;
}
