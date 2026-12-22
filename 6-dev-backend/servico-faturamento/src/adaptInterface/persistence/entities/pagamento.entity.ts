import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// Tabela de pagamentos no banco de faturamento
// Pertence à camada de persistência: o domínio usa PagamentoModel
@Entity('Pagamento')
export class Pagamento {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column('integer')
  codAss: number;

  @Column('decimal')
  valorPago: number;

  @Column('datetime')
  dataPagamento: Date;
}
