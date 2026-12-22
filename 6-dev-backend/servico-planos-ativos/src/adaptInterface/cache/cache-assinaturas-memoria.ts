import { Injectable } from '@nestjs/common';
import { ICacheAssinaturas } from '../../application/cache-assinaturas.js';

// Cache em memória: cada instancia do serviço guarda a sua
// Utilizada essa abordagem mesmo que entendendo não ser robusta
// e pouco utilizada em sistemas reais, pois a complexidade do sistema
// proposto em relação ao tempo disponibilizado
// faz com que as decisões das soluções sejam escolhidas de forma mais simples
@Injectable()
export class CacheAssinaturasMemoria extends ICacheAssinaturas {
  private readonly fimPorAssinatura = new Map<number, Date>();

  consulta(codAss: number): Date | undefined {
    return this.fimPorAssinatura.get(codAss);
  }

  guarda(codAss: number, dataFim: Date): void {
    this.fimPorAssinatura.set(codAss, dataFim);
  }

  remove(codAss: number): void {
    this.fimPorAssinatura.delete(codAss);
  }
}
