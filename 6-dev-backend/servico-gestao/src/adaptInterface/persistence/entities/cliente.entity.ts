import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// Tabela de clientes no banco de dados
// Pertence à camada de persistência: o domínio usa ClienteModel
@Entity('Cliente')
export class Cliente {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column('varchar')
  nome: string;

  @Column('varchar')
  email: string;
}
