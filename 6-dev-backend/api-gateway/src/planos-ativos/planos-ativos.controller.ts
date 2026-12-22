import { Controller, Get, Inject, Param, ParseIntPipe } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

// rota pública do ServicoPlanosAtivos: o gateway valida o parametro e repassa a consulta pela fila do RabbitMQ
@Controller('planosativos')
export class PlanosAtivosController {
  constructor(
    @Inject('SERVICO_PLANOS_ATIVOS') private readonly planosAtivos: ClientProxy,
  ) {}

  @Get(':codass')
  consultarPlanoAtivo(
    @Param('codass', ParseIntPipe) codAss: number,
  ): Observable<boolean> {
    return this.planosAtivos.send<boolean>('consultarPlanoAtivo', { codAss });
  }
}
