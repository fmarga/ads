import { Injectable, Logger } from '@nestjs/common';
import { ICacheAssinaturas } from './cache-assinaturas.js';

// Caso de uso: tirar uma assinatura da cache quando um pagamento é registrado para que a próxima consulta busque a informação atualizada
@Injectable()
export class RemoverDaCache_UC {
  private readonly logger = new Logger(RemoverDaCache_UC.name);

  constructor(private readonly cache: ICacheAssinaturas) {}

  run(codAss: number): void {
    this.cache.remove(codAss);
    this.logger.log(`Assinatura ${codAss}: removida da cache após o pagamento`);
  }
}
