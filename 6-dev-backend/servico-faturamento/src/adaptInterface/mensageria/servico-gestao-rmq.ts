import {
  Inject,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout, TimeoutError } from 'rxjs';
import { IServicoGestao } from '../../application/servico-gestao.js';

// consulta o ServicoGestao pela fila do RabbitMQ
@Injectable()
export class ServicoGestaoRMQ extends IServicoGestao {
  constructor(@Inject('SERVICO_GESTAO') private readonly gestao: ClientProxy) {
    super();
  }

  async assinaturaExiste(codAss: number): Promise<boolean> {
    try {
      await firstValueFrom(
        this.gestao.send('consultarAssinatura', { codAss }).pipe(timeout(3000)),
      );
      return true;
    } catch (erro) {
      if (erro instanceof TimeoutError) {
        throw new ServiceUnavailableException('ServicoGestao indisponível');
      }
      if ((erro as { statusCode?: unknown })?.statusCode === 404) {
        return false;
      }
      throw erro;
    }
  }
}
