import { Injectable } from '@nestjs/common';
import { PlanoModel } from '../entities/plano.model.js';
import { Plano } from '../../adaptInterface/persistence/entities/plano.entity.js';

// Regras de negócio sobre planos
@Injectable()
export class ServicoPlano {
  // Altera o custo mensal e registra a data da modificação
  alteraCustoMensal(
    plano: Plano,
    novoCusto: number,
    hoje: Date = new Date(),
  ): void {
    plano.custoMensal = novoCusto;
    plano.data = hoje;
  }
}
