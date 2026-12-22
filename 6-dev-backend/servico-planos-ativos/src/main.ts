import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';
import { HttpParaRpcFilter } from './adaptInterface/filters/http-para-rpc.filter.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL ?? 'amqp://admin:admin@localhost:5672'],
        queue: 'fila_planos_ativos',
      },
    },
  );
  app.useGlobalFilters(new HttpParaRpcFilter());
  await app.listen();
}
await bootstrap();
