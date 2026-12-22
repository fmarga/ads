import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseEnumPipe,
  ParseFloatPipe,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

// Tipos aceitos na rota de assinaturas por tipo
enum TipoConsultaAssinatura {
  TODOS = 'TODOS',
  ATIVOS = 'ATIVOS',
  CANCELADOS = 'CANCELADOS',
}

// Rotas HTTP do ServicoGestao. O gateway só repassa cada chamada para a
// gestão pela fila do RabiitMQ e devolve a resposta
@Controller('gestao')
export class GestaoController {
  constructor(@Inject('SERVICO_GESTAO') private readonly gestao: ClientProxy) {}

  @Get('clientes')
  listarClientes() {
    return this.gestao.send('listarClientes', {});
  }

  @Get('planos')
  listarPlanos() {
    return this.gestao.send('listarPlanos', {});
  }

  @Get('assinaturascliente/:codcli')
  listarAssinaturasCliente(@Param('codcli', ParseIntPipe) codCli: number) {
    return this.gestao.send('listarAssinaturasCliente', { codCli });
  }

  @Get('assinaturasplano/:codplano')
  listarAssinaturasPlano(@Param('codplano', ParseIntPipe) codPlano: number) {
    return this.gestao.send('listarAssinaturasPlano', { codPlano });
  }

  @Get('assinaturas/:tipo')
  listarAssinaturasTipo(
    @Param('tipo', new ParseEnumPipe(TipoConsultaAssinatura))
    tipo: TipoConsultaAssinatura,
  ) {
    return this.gestao.send('listarAssinaturasTipo', { tipo });
  }

  @Patch('planos/:idplano')
  atualizarCustoPlano(
    @Param('idplano', ParseIntPipe) codPlano: number,
    @Body('custoMensal', ParseFloatPipe) custoMensal: number,
  ) {
    return this.gestao.send('atualizarCustoPlano', { codPlano, custoMensal });
  }

  @Post('assinaturas')
  criarAssinatura(
    @Body('codCli', ParseIntPipe) codCli: number,
    @Body('codPlano', ParseIntPipe) codPlano: number,
    @Body('custoFinal', ParseFloatPipe) custoFinal: number,
    @Body('descricao') descricao: unknown,
  ) {
    if (typeof descricao !== 'string') {
      throw new BadRequestException('descricao deve ser um texto');
    }
    return this.gestao.send('criarAssinatura', {
      codCli,
      codPlano,
      custoFinal,
      descricao,
    });
  }
}
