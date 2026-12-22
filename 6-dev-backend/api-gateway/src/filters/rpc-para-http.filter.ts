import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { exec } from 'child_process';
import { Response } from 'express';
import { TimeoutError } from 'rxjs';

// Converte em resposta HTTP os erros que chegam ao gateway: os de validação do
// próprio gateway, os devolvidos pelos serviços e o do serviço sem resposta
@Catch()
export class RpcParaHttpFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const resposta = host.switchToHttp().getResponse<Response>();

    if (exception instanceof HttpException) {
      resposta.status(exception.getStatus()).json(exception.getResponse());
      return;
    }

    if (exception instanceof TimeoutError) {
      resposta.status(HttpStatus.GATEWAY_TIMEOUT).json({
        statusCode: HttpStatus.GATEWAY_TIMEOUT,
        message: 'O serviço não respondeu a tempo',
      });
      return;
    }

    const erro = exception as { statusCode?: unknown; message?: unknown };
    const statusCode =
      typeof erro?.statusCode === 'number'
        ? erro.statusCode
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      typeof erro?.message === 'string' ? erro.message : 'Erro interno';
    resposta.status(statusCode).json({ statusCode, message });
  }
}
