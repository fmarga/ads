import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// Tabela de planos no banco de dados
// Pertence à camada de persistência: o domínio usa PlanoModel
@Entity('Plano')
export class Plano {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column('varchar')
  nome: string;

  @Column('decimal')
  custoMensal: number;

  // Data da última modificação. Usa datetime porque o tipo date
  // do SQLite volta como texto e pode deslocar o dia pelo fuso horário
  @Column('datetime')
  data: Date;

  @Column('varchar')
  descricao: string;
}
