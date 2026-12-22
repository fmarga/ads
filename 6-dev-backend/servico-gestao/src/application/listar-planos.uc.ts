import { Injectable } from '@nestjs/common';
import { IPlanoRepository } from '../domain/repositories/plano.repository.js';

// Dados de um plano devolvidos pela API
export interface PlanoDTO {
  codigo: number;
  nome: string;
  custoMensal: number;
  data: Date;
  descricao: string;
}

// Caso de uso: listar todos os planos cadastrados
@Injectable()
export class ListarPlanos_UC {
  constructor(private readonly planoRepository: IPlanoRepository) {}

  async run(): Promise<PlanoDTO[]> {
    const planos = await this.planoRepository.todos();
    return planos.map((plano) => ({
      codigo: plano.codigo,
      nome: plano.nome,
      custoMensal: plano.custoMensal,
      data: plano.data,
      descricao: plano.descricao,
    }));
  }
}
