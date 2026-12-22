// o que o faturamento precisa saber do ServicoGestao
// o caso de uso depende deste contrato, e não do RabbitMQ
export abstract class IServicoGestao {
  abstract assinaturaExiste(codAss: number): Promise<boolean>;
}
