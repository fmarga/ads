import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanoModel } from '../../../domain/entities/plano.model.js';
import { IPlanoRepository } from '../../../domain/repositories/plano.repository.js';
import { Plano } from '../entities/plano.entity.js';

// Implementação do contrato IPlanoRepository usando TypeORM
@Injectable()
export class PlanoRepositoryORM extends IPlanoRepository {
  constructor(
    @InjectRepository(Plano)
    private readonly planoRep: Repository<Plano>,
  ) {
    super();
  }

  async todos(): Promise<PlanoModel[]> {
    const resp = await this.planoRep.find();
    return resp.map(PlanoRepositoryORM.createFromObject);
  }

  async consultaPorCodigo(codigo: number): Promise<PlanoModel | null> {
    const resp = await this.planoRep.findOneBy({ codigo });
    return resp ? PlanoRepositoryORM.createFromObject(resp) : null;
  }

  // Como o plano já tem código, o save atualiza a linha existente
  async atualiza(plano: PlanoModel): Promise<PlanoModel> {
    const resp = await this.planoRep.save(plano);
    return PlanoRepositoryORM.createFromObject(resp);
  }

  // Converte a entidade do banco no model do domínio
  static createFromObject(plano: Plano): PlanoModel {
    return new PlanoModel(
      plano.codigo,
      plano.nome,
      plano.custoMensal,
      plano.data,
      plano.descricao,
    );
  }
}
