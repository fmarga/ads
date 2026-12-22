import { Controller } from '@nestjs/common';
import {
  ClienteDTO,
  ListarClientes_UC,
} from '../../application/listar-clientes.uc.js';
import {
  ListarPlanos_UC,
  PlanoDTO,
} from '../../application/listar-planos.uc.js';
import { ListarAssinaturasCliente_UC } from '../../application/listar-assinaturas-cliente.uc.js';
import { AssinaturaResumoDTO } from '../../application/assinatura-resumo.dto.js';
import { ListarAssinaturasPlano_UC } from '../../application/listar-assinaturas-plano.uc.js';
import { TipoConsultaAssinatura } from '../../domain/entities/assinatura.model.js';
import { ListarAssinaturasTipo_UC } from '../../application/listar-assinaturas-tipo.uc.js';
import { AtualizarCustoPlano_UC } from '../../application/atualizar-custo-plano.uc.js';
import { CriarAssinatura_UC } from '../../application/criar-assinatura.uc.js';
import { AssinaturaDTO } from '../../application/assinatura.dto.js';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { ConsultarAssinatura_UC } from '../../application/consultar-assinatura.uc.js';
import type { PagamentoEvento } from '../../application/registrar-pagamento-assinatura.uc.js';
import { RegistrarPagamentoAssinatura_UC } from '../../application/registrar-pagamento-assinatura.uc.js';

// Mensagens do ServicoGestao, recebidas pelo RabbitMQ. Cada uma só repassa a
// chamada para um caso de uso. Os dados de entrada são validados no api-gateway
@Controller()
export class GestaoController {
  constructor(
    private readonly listarClientesUC: ListarClientes_UC,
    private readonly listarPlanosUC: ListarPlanos_UC,
    private readonly listarAssinaturasClientesUC: ListarAssinaturasCliente_UC,
    private readonly listarAssinaturasPlanoUC: ListarAssinaturasPlano_UC,
    private readonly listarAssinaturasTipoUC: ListarAssinaturasTipo_UC,
    private readonly atualizarCustoPlanoUC: AtualizarCustoPlano_UC,
    private readonly criarAssinaturaUC: CriarAssinatura_UC,
    private readonly consultarAssinaturaUC: ConsultarAssinatura_UC,
    private readonly registrarPagamentoAssinaturaUC: RegistrarPagamentoAssinatura_UC,
  ) {}

  @MessagePattern('listarClientes')
  async listarClientes(): Promise<ClienteDTO[]> {
    return this.listarClientesUC.run();
  }

  @MessagePattern('listarPlanos')
  async listarPlanos(): Promise<PlanoDTO[]> {
    return this.listarPlanosUC.run();
  }

  @MessagePattern('listarAssinaturasCliente')
  async listarAssinaturasCliente(
    @Payload() dados: { codCli: number },
  ): Promise<AssinaturaResumoDTO[]> {
    return this.listarAssinaturasClientesUC.run(dados.codCli);
  }

  @MessagePattern('listarAssinaturasPlano')
  async listarAssinaturasPlano(
    @Payload() dados: { codPlano: number },
  ): Promise<AssinaturaResumoDTO[]> {
    return this.listarAssinaturasPlanoUC.run(dados.codPlano);
  }

  @MessagePattern('listarAssinaturasTipo')
  async listarAssinaturasTipo(
    @Payload() dados: { tipo: TipoConsultaAssinatura },
  ): Promise<AssinaturaResumoDTO[]> {
    return this.listarAssinaturasTipoUC.run(dados.tipo);
  }

  @MessagePattern('consultarAssinatura')
  async consultarAssinatura(
    @Payload() dados: { codAss: number },
  ): Promise<AssinaturaResumoDTO> {
    return this.consultarAssinaturaUC.run(dados.codAss);
  }

  @MessagePattern('atualizarCustoPlano')
  async atualizarCustoPlano(
    @Payload() dados: { codPlano: number; custoMensal: number },
  ): Promise<PlanoDTO> {
    return this.atualizarCustoPlanoUC.run(dados.codPlano, dados.custoMensal);
  }

  @MessagePattern('criarAssinatura')
  async criarAssinatura(
    @Payload()
    dados: {
      codCli: number;
      codPlano: number;
      custoFinal: number;
      descricao: string;
    },
  ): Promise<AssinaturaDTO> {
    return this.criarAssinaturaUC.run(
      dados.codCli,
      dados.codPlano,
      dados.custoFinal,
      dados.descricao,
    );
  }

  @EventPattern('PagamentoPlanoServicoGestao')
  async pagamentoRegistrado(@Payload() evento: PagamentoEvento): Promise<void> {
    await this.registrarPagamentoAssinaturaUC.run(evento);
  }
}
