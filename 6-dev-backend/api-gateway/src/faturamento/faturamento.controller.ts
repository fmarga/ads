import {
  Body,
  Controller,
  Inject,
  ParseFloatPipe,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

// rotas HTTP do ServicoFaturamento. O gateqay valida a entrada e repassa a chamada para o faturamento pela fila do RabbitMQ
@Controller()
export class FaturamentoController {
  constructor(
    @Inject('SERVICO_FATURAMENTO') private readonly faturamento: ClientProxy,
  ) {}

  // a especificação não define corpo de resposta: devolve só o status 201
  @Post('registrarpagamento')
  async registrarPagamento(
    @Body('dia', ParseIntPipe) dia: number,
    @Body('mes', ParseIntPipe) mes: number,
    @Body('ano', ParseIntPipe) ano: number,
    @Body('codAss', ParseIntPipe) codAss: number,
    @Body('valorPago', ParseFloatPipe) valorPago: number,
  ): Promise<void> {
    await firstValueFrom(
      this.faturamento.send('registrarPagamento', {
        dia,
        mes,
        ano,
        codAss,
        valorPago,
      }),
    );
  }
}
