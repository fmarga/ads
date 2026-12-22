import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { ConsultarPlanoAtivo_UC } from '../../application/consultar-plano-ativo.uc.js';
import { RemoverDaCache_UC } from '../../application/remover-da-cache.uc.js';

// mensagens e eventos do ServicoPlanosAtivos recebidos pelo RabbitMQ
@Controller()
export class PlanosAtivosController {
  constructor(
    private readonly consultarPlanoAtivoUC: ConsultarPlanoAtivo_UC,
    private readonly removerDaCacheUC: RemoverDaCache_UC,
  ) {}

  @MessagePattern('consultarPlanoAtivo')
  async consultarPlanoAtivo(
    @Payload() dados: { codAss: number },
  ): Promise<boolean> {
    return this.consultarPlanoAtivoUC.run(dados.codAss);
  }

  @EventPattern('PagamentoPlanoServicoPlanosAtivos')
  pagamentoRegistrado(@Payload() evento: { codAss: number }): void {
    this.removerDaCacheUC.run(evento.codAss);
  }
}
