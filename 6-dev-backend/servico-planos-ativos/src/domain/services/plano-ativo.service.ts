import { Injectable } from '@nestjs/common';

// Regra de negócio: uma assinatura está ativa enquanto o fim da validade
// do último pagamento for posterior à data atual. O ServicoGestao calcula
// essa data (último pagamento + 30 dias), e aqui só se compara com hoje
@Injectable()
export class ServicoPlanoAtivo {
  estaAtivo(dataFim: Date, hoje: Date = new Date()): boolean {
    return dataFim > hoje;
  }
}
