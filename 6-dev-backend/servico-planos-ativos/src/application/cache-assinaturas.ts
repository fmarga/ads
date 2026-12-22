// Cache com o fim da validade de cada assinatura já consultada
// O caso de uso depende deste contrato, e não de onde a cache fica guardada
export abstract class ICacheAssinaturas {
  abstract consulta(codAss: number): Date | undefined;
  abstract guarda(codAss: number, dataFim: Date): void;
  abstract remove(codAss: number): void;
}
