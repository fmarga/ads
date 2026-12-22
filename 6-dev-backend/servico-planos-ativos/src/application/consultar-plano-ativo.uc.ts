import { Injectable, Logger } from '@nestjs/common';
import { ServicoPlanoAtivo } from '../domain/services/plano-ativo.service.js';
import { ICacheAssinaturas } from './cache-assinaturas.js';
import { IServicoGestao } from './servico-gestao.js';

// Caso de uso: responder se uma assinatura está ativa. Consulta primeiro a cache, e se a assinatura não estiver nela, pergunta ao ServicoGestao
@Injectable()
export class ConsultarPlanoAtivo_UC {
  private readonly logger = new Logger(ConsultarPlanoAtivo_UC.name);

  constructor(
    private readonly cache: ICacheAssinaturas,
    private readonly servicoGestao: IServicoGestao,
    private readonly servicoPlanoAtivo: ServicoPlanoAtivo,
  ) {}

  async run(codAss: number): Promise<boolean> {
    let dataFim = this.cache.consulta(codAss);
    if (dataFim) {
      this.logger.log(`Assinatura ${codAss}: resposta da cache`);
    } else {
      const fimValidade = await this.servicoGestao.consultaFimValidade(codAss);

      // assinatura inexistente
      if (!fimValidade) {
        this.logger.log(`Assinatura ${codAss}: não existe na gestão`);
        return false;
      }

      this.cache.guarda(codAss, fimValidade);
      this.logger.log(
        `Assinatura ${codAss}: consultada na gestão e guardada na cache`,
      );
      dataFim = fimValidade;
    }

    return this.servicoPlanoAtivo.estaAtivo(dataFim);
  }
}
