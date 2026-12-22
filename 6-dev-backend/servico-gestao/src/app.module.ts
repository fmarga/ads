import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './adaptInterface/persistence/entities/cliente.entity.js';
import { Plano } from './adaptInterface/persistence/entities/plano.entity.js';
import { Assinatura } from './adaptInterface/persistence/entities/assinatura.entity.js';
import { IClienteRepository } from './domain/repositories/cliente.repository.js';
import { ClienteRepositoryORM } from './adaptInterface/persistence/repositories/cliente-orm.repository.js';
import { IPlanoRepository } from './domain/repositories/plano.repository.js';
import { PlanoRepositoryORM } from './adaptInterface/persistence/repositories/plano-orm.repository.js';
import { IAssinaturaRepository } from './domain/repositories/assinatura.repository.js';
import { AssinaturaRepositoryORM } from './adaptInterface/persistence/repositories/assinatura-orm.repository.js';
import { SeedService } from './adaptInterface/persistence/seed.service.js';
import { GestaoController } from './adaptInterface/controllers/gestao.controller.js';
import { ListarClientes_UC } from './application/listar-clientes.uc.js';
import { ListarPlanos_UC } from './application/listar-planos.uc.js';
import { ServicoAssinatura } from './domain/services/assinatura.service.js';
import { ListarAssinaturasCliente_UC } from './application/listar-assinaturas-cliente.uc.js';
import { ListarAssinaturasPlano_UC } from './application/listar-assinaturas-plano.uc.js';
import { ListarAssinaturasTipo_UC } from './application/listar-assinaturas-tipo.uc.js';
import { ServicoPlano } from './domain/services/plano.service.js';
import { AtualizarCustoPlano_UC } from './application/atualizar-custo-plano.uc.js';
import { CriarAssinatura_UC } from './application/criar-assinatura.uc.js';
import { ConsultarAssinatura_UC } from './application/consultar-assinatura.uc.js';
import { RegistrarPagamentoAssinatura_UC } from './application/registrar-pagamento-assinatura.uc.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'gestao.sqlite',
      synchronize: true,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([Cliente, Plano, Assinatura]),
  ],
  controllers: [GestaoController],
  providers: [
    { provide: IClienteRepository, useClass: ClienteRepositoryORM },
    { provide: IPlanoRepository, useClass: PlanoRepositoryORM },
    { provide: IAssinaturaRepository, useClass: AssinaturaRepositoryORM },
    SeedService,
    ListarClientes_UC,
    ListarPlanos_UC,
    ServicoAssinatura,
    ListarAssinaturasCliente_UC,
    ListarAssinaturasPlano_UC,
    ListarAssinaturasTipo_UC,
    ServicoPlano,
    AtualizarCustoPlano_UC,
    CriarAssinatura_UC,
    ConsultarAssinatura_UC,
    RegistrarPagamentoAssinatura_UC,
  ],
})
export class AppModule {}
