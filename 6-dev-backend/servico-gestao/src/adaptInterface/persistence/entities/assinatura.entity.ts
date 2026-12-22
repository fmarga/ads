import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// Tabela de assinaturas no banco de dados
// Pertence à camada de persistência: o domínio usa AssinaturaModel
@Entity('Assinatura')
export class Assinatura {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column('integer')
  codPlano: number;

  @Column('integer')
  codCli: number;

  @Column('datetime')
  inicioFidelidade: Date;

  @Column('datetime')
  fimFidelidade: Date;

  @Column('datetime')
  dataUltimoPagamento: Date;

  @Column('decimal')
  custoFinal: number;

  @Column('varchar')
  descricao: string;
}
