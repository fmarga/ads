import { Injectable, NotFoundException } from '@nestjs/common';
import { IAssinaturaRepository } from '../domain/repositories/assinatura.repository.js';
import { ServicoAssinatura } from '../domain/services/assinatura.service.js';
import {
  AssinaturaResumoDTO,
  criaAssinaturaResumoDTO,
} from './assinatura-resumo.dto.js';

// Caso de uso: consultar uma assinatura pelo código, com o status atual
// Usado pelos outros serviços, que não tem acesso ao banco de gestão
@Injectable()
export class ConsultarAssinatura_UC {
  constructor(
    private readonly assinaturaRepository: IAssinaturaRepository,
    private readonly servicoAssinatura: ServicoAssinatura,
  ) {}

  async run(codAss: number): Promise<AssinaturaResumoDTO> {
    const assinatura =
      await this.assinaturaRepository.consultaPorCodigo(codAss);
    if (!assinatura) {
      throw new NotFoundException(`Assinatura ${codAss} não encontrada`);
    }
    return criaAssinaturaResumoDTO(
      assinatura,
      this.servicoAssinatura.fimValidade(assinatura),
      this.servicoAssinatura.status(assinatura),
    );
  }
}
