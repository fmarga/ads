import { Injectable, NotFoundException } from '@nestjs/common';
import { IPlanoRepository } from '../domain/repositories/plano.repository.js';
import { ServicoPlano } from '../domain/services/plano.service.js';
import { PlanoDTO } from './listar-planos.uc.js';

// Caso de uso: atualizar o custo mensal de um plano
@Injectable()
export class AtualizarCustoPlano_UC {
  constructor(
    private readonly planoRepository: IPlanoRepository,
    private readonly servicoPlano: ServicoPlano,
  ) {}

  async run(codPlano: number, custoMensal: number): Promise<PlanoDTO> {
    const plano = await this.planoRepository.consultaPorCodigo(codPlano);
    if (!plano) {
      throw new NotFoundException(`Plano ${codPlano} não encontrado`);
    }
    this.servicoPlano.alteraCustoMensal(plano, custoMensal);
    const salvo = await this.planoRepository.atualiza(plano);
    return {
      codigo: salvo.codigo,
      nome: salvo.nome,
      custoMensal: salvo.custoMensal,
      data: salvo.data,
      descricao: salvo.descricao,
    };
  }
}
