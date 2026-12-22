import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity.js';
import { Plano } from './entities/plano.entity.js';
import { Assinatura } from './entities/assinatura.entity.js';

// Devolve a data de hoje deslocada em alguns dias (negativo = passado)
function diasAPartirDeHoje(dias: number): Date {
  const data = new Date();
  data.setDate(data.getDate() + dias);
  return data;
}

// Popula o banco com dados iniciais na primeira execução do sistema
@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRep: Repository<Cliente>,
    @InjectRepository(Plano)
    private readonly planoRep: Repository<Plano>,
    @InjectRepository(Assinatura)
    private readonly assinaturaRep: Repository<Assinatura>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    // Se já existem clientes, o banco já foi populado antes
    if ((await this.clienteRep.count()) > 0) {
      return;
    }

    // Os códigos são gerados na ordem de inserção: 1, 2, 3, ...
    await this.clienteRep.save([
      { nome: 'Mariana Carrara', email: 'mariana.carrara@email.com' },
      { nome: 'José Falero', email: 'jose.falero@email.com' },
      { nome: 'Jorge Amado', email: 'jorge.amado@email.com' },
      { nome: 'Machado de Assis', email: 'machado.de.assis@email.com' },
      { nome: 'Lygia Fagundes Telles', email: 'lygia.telles@email.com' },
      { nome: 'Socorro Acioli', email: 'socorro.acioli@email.com' },
      { nome: 'Clarice Lispector', email: 'clarice.lispector@email.com' },
      { nome: 'Graciliano Ramos', email: 'graciliano.ramos@email.com' },
      { nome: 'Conceição Evaristo', email: 'conceicao.evaristo@email.com' },
      { nome: 'Jeferson Tenório', email: 'jeferson.tenorio@email.com' },
    ]);

    await this.planoRep.save([
      {
        nome: 'Internet 150MB',
        custoMensal: 49.9,
        data: diasAPartirDeHoje(-90),
        descricao: 'Internet fibra 150MB',
      },
      {
        nome: 'Internet 200MB',
        custoMensal: 79.9,
        data: diasAPartirDeHoje(-30),
        descricao: 'Internet fibra 200MB',
      },
      {
        nome: 'Internet 300MB',
        custoMensal: 99.9,
        data: diasAPartirDeHoje(-30),
        descricao: 'Internet fibra 300MB',
      },
      {
        nome: 'Internet 500MB',
        custoMensal: 129.9,
        data: diasAPartirDeHoje(-50),
        descricao: 'Internet fibra 500MB',
      },
      {
        nome: 'Internet 1GB',
        custoMensal: 159.9,
        data: diasAPartirDeHoje(-20),
        descricao: 'Internet fibra 1GB',
      },
    ]);

    await this.assinaturaRep.save([
      // Ativa: último pagamento há 10 dias
      {
        codPlano: 1,
        codCli: 1,
        inicioFidelidade: diasAPartirDeHoje(-100),
        fimFidelidade: diasAPartirDeHoje(-100 + 365),
        dataUltimoPagamento: diasAPartirDeHoje(-10),
        custoFinal: 39.9,
        descricao: 'Desconto de 20% pela fidelidade de 12 meses',
      },
      // Ativa: mesmo cliente da anterior, pago há 5 dias
      {
        codPlano: 3,
        codCli: 1,
        inicioFidelidade: diasAPartirDeHoje(-30),
        fimFidelidade: diasAPartirDeHoje(-30 + 365),
        dataUltimoPagamento: diasAPartirDeHoje(-5),
        custoFinal: 84.9,
        descricao: 'Desconto de 15% por já ser cliente de outro plano',
      },
      // Cancelada: último pagamento há 50 dias, mesmo plano da primeira
      {
        codPlano: 1,
        codCli: 4,
        inicioFidelidade: diasAPartirDeHoje(-400),
        fimFidelidade: diasAPartirDeHoje(-400 + 365),
        dataUltimoPagamento: diasAPartirDeHoje(-50),
        custoFinal: 42.4,
        descricao: 'Desconto de 15% em campanha de lançamento',
      },
      // Cancelada: último pagamento há 150 dias
      {
        codPlano: 2,
        codCli: 7,
        inicioFidelidade: diasAPartirDeHoje(-500),
        fimFidelidade: diasAPartirDeHoje(-500 + 365),
        dataUltimoPagamento: diasAPartirDeHoje(-150),
        custoFinal: 71.9,
        descricao: 'Desconto de 10% negociado pelo atendente',
      },
      // Ativa: último pagamento há 20 dias
      {
        codPlano: 5,
        codCli: 9,
        inicioFidelidade: diasAPartirDeHoje(-200),
        fimFidelidade: diasAPartirDeHoje(-200 + 365),
        dataUltimoPagamento: diasAPartirDeHoje(-20),
        custoFinal: 119.9,
        descricao: 'Desconto de 25% na contratação com fidelidade',
      },
    ]);
  }
}
