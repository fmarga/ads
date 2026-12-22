import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IPagamentoRepository } from '../../../domain/repositories/pagamento.repository.js';
import {
  NovoPagamento,
  PagamentoModel,
} from '../../../domain/entities/pagamento.model.js';
import { Pagamento } from '../entities/pagamento.entity.js';

@Injectable()
export class PagamentoRepositoryORM extends IPagamentoRepository {
  constructor(
    @InjectRepository(Pagamento)
    private readonly pagamentoRep: Repository<Pagamento>,
  ) {
    super();
  }

  async cadastra(pagamento: NovoPagamento): Promise<PagamentoModel> {
    const resp = await this.pagamentoRep.save(pagamento);
    return PagamentoRepositoryORM.createFromObject(resp);
  }

  // Converte a entidade do banco em model do domínio
  static createFromObject(pagamento: Pagamento): PagamentoModel {
    return new PagamentoModel(
      pagamento.codigo,
      pagamento.codAss,
      pagamento.valorPago,
      pagamento.dataPagamento,
    );
  }
}
