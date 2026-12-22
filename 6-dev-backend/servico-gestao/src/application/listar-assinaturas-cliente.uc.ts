import { Injectable } from '@nestjs/common';
import { IAssinaturaRepository } from '../domain/repositories/assinatura.repository.js';
import { ServicoAssinatura } from '../domain/services/assinatura.service.js';
import {
  AssinaturaResumoDTO,
  criaAssinaturaResumoDTO,
} from './assinatura-resumo.dto.js';

// Caso de uso: listar as assinaturas de um cliente, com o status de cada uma
@Injectable()
export class ListarAssinaturasCliente_UC {
  constructor(
    private readonly assinaturaRepository: IAssinaturaRepository,
    private readonly servicoAssinatura: ServicoAssinatura,
  ) {}

  async run(codCli: number): Promise<AssinaturaResumoDTO[]> {
    const assinaturas =
      await this.assinaturaRepository.consultaPorCliente(codCli);
    return assinaturas.map((assinatura) =>
      criaAssinaturaResumoDTO(
        assinatura,
        this.servicoAssinatura.fimValidade(assinatura),
        this.servicoAssinatura.status(assinatura),
      ),
    );
  }
}
