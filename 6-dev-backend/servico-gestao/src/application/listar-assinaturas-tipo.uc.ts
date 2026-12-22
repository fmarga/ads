import { Injectable } from '@nestjs/common';
import { TipoConsultaAssinatura } from '../domain/entities/assinatura.model.js';
import { IAssinaturaRepository } from '../domain/repositories/assinatura.repository.js';
import { ServicoAssinatura } from '../domain/services/assinatura.service.js';
import {
  AssinaturaResumoDTO,
  criaAssinaturaResumoDTO,
} from './assinatura-resumo.dto.js';

// Caso de uso: listar as assinaturas de um tipo (TODOS, ATIVOS, CANCELADOS)
@Injectable()
export class ListarAssinaturasTipo_UC {
  constructor(
    private readonly assinaturaRepository: IAssinaturaRepository,
    private readonly servicoAssinatura: ServicoAssinatura,
  ) {}

  async run(tipo: TipoConsultaAssinatura): Promise<AssinaturaResumoDTO[]> {
    const todas = await this.assinaturaRepository.todos();
    const filtradas = this.servicoAssinatura.filtraPorTipo(todas, tipo);
    return filtradas.map((assinatura) =>
      criaAssinaturaResumoDTO(
        assinatura,
        this.servicoAssinatura.fimValidade(assinatura),
        this.servicoAssinatura.status(assinatura),
      ),
    );
  }
}
