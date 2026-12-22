import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClienteModel } from '../../../domain/entities/cliente.model.js';
import { IClienteRepository } from '../../../domain/repositories/cliente.repository.js';
import { Cliente } from '../entities/cliente.entity.js';

// Implementação do contrato IClienteRepository usando TypeORM
@Injectable()
export class ClienteRepositoryORM extends IClienteRepository {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRep: Repository<Cliente>,
  ) {
    super();
  }

  async todos(): Promise<ClienteModel[]> {
    const resp = await this.clienteRep.find();
    return resp.map(ClienteRepositoryORM.createFromObject);
  }

  async consultaPorCodigo(codigo: number): Promise<ClienteModel | null> {
    const resp = await this.clienteRep.findOneBy({ codigo });
    return resp ? ClienteRepositoryORM.createFromObject(resp) : null;
  }

  // Converte a entidade do banco no model do domínio
  static createFromObject(cliente: Cliente): ClienteModel {
    return new ClienteModel(cliente.codigo, cliente.nome, cliente.email);
  }
}
