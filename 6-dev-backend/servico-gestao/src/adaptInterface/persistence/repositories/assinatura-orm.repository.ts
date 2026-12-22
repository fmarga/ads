import { Injectable } from '@nestjs/common';
import { IAssinaturaRepository } from '../../../domain/repositories/assinatura.repository.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Assinatura } from '../entities/assinatura.entity.js';
import {
  AssinaturaModel,
  NovaAssinatura,
} from '../../../domain/entities/assinatura.model.js';

@Injectable()
export class AssinaturaRepositoryORM extends IAssinaturaRepository {
  constructor(
    @InjectRepository(Assinatura)
    private readonly assinaturaRep: Repository<Assinatura>,
  ) {
    super();
  }

  async todos(): Promise<AssinaturaModel[]> {
    const resp = await this.assinaturaRep.find();
    return resp.map(AssinaturaRepositoryORM.createFromObject);
  }

  async consultaPorCliente(codCli: number): Promise<AssinaturaModel[]> {
    const resp = await this.assinaturaRep.findBy({ codCli });
    return resp.map(AssinaturaRepositoryORM.createFromObject);
  }

  async consultaPorPlano(codPlano: number): Promise<AssinaturaModel[]> {
    const resp = await this.assinaturaRep.findBy({ codPlano });
    return resp.map(AssinaturaRepositoryORM.createFromObject);
  }

  async consultaPorCodigo(codigo: number): Promise<AssinaturaModel | null> {
    const resp = await this.assinaturaRep.findOneBy({ codigo });
    return resp ? AssinaturaRepositoryORM.createFromObject(resp) : null;
  }

  async cadastra(assinatura: NovaAssinatura): Promise<AssinaturaModel> {
    const resp = await this.assinaturaRep.save(assinatura);
    return AssinaturaRepositoryORM.createFromObject(resp);
  }

  async atualiza(assinatura: AssinaturaModel): Promise<AssinaturaModel> {
    const resp = await this.assinaturaRep.save(assinatura);
    return AssinaturaRepositoryORM.createFromObject(resp);
  }

  // Converte a entidade do banco no model do domínio
  static createFromObject(assinatura: Assinatura): AssinaturaModel {
    return new AssinaturaModel(
      assinatura.codigo,
      assinatura.codPlano,
      assinatura.codCli,
      assinatura.inicioFidelidade,
      assinatura.fimFidelidade,
      assinatura.dataUltimoPagamento,
      assinatura.custoFinal,
      assinatura.descricao,
    );
  }
}
