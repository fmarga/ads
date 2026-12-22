import { Injectable, NotFoundException } from '@nestjs/common';
import { IAssinaturaRepository } from '../domain/repositories/assinatura.repository.js';
import { IClienteRepository } from '../domain/repositories/cliente.repository.js';
import { IPlanoRepository } from '../domain/repositories/plano.repository.js';
import { ServicoAssinatura } from '../domain/services/assinatura.service.js';
import { AssinaturaDTO, criaAssinaturaDTO } from './assinatura.dto.js';

// Caso de uso: criar uma assinatura de um plano para um cliente
@Injectable()
export class CriarAssinatura_UC {
  constructor(
    private readonly clienteRepository: IClienteRepository,
    private readonly planoRepository: IPlanoRepository,
    private readonly assinaturaRepository: IAssinaturaRepository,
    private readonly servicoAssinatura: ServicoAssinatura,
  ) {}

  async run(
    codCli: number,
    codPlano: number,
    custoFinal: number,
    descricao: string,
  ): Promise<AssinaturaDTO> {
    const cliente = await this.clienteRepository.consultaPorCodigo(codCli);
    if (!cliente) {
      throw new NotFoundException(`Cliente ${codCli} não encontrado`);
    }
    const plano = await this.planoRepository.consultaPorCodigo(codPlano);
    if (!plano) {
      throw new NotFoundException(`Plano ${codPlano} não encontrado`);
    }
    const nova = this.servicoAssinatura.criaNovaAssinatura(
      codCli,
      codPlano,
      custoFinal,
      descricao,
    );
    const salva = await this.assinaturaRepository.cadastra(nova);
    return criaAssinaturaDTO(salva);
  }
}
