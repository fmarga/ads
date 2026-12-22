import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { RpcParaHttpFilter } from './filters/rpc-para-http.filter.js';
import { TimeoutInterceptor } from './interceptors/timeout.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new RpcParaHttpFilter());
  app.useGlobalInterceptors(new TimeoutInterceptor());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
