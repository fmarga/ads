import { Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';

// Os casos de uso lançam exceções HTTP (ex: NotFoundException). Num microsserviço,
// o Nest troca qualquer uma delas por um erro genérico. Este filtro devolve ao
// gateway o status e a mensagem originais
@Catch(HttpException)
export class HttpParaRpcFilter implements ExceptionFilter {
  catch(exception: HttpException): Observable<never> {
    return throwError(() => ({
      statusCode: exception.getStatus(),
      message: exception.message,
    }));
  }
}
