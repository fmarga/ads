export class PlanoModel {
  codigo: number;
  nome: string;
  custoMensal: number;
  data: Date; // Data da última modificação do plano
  descricao: string;

  constructor(
    codigo: number,
    nome: string,
    custoMensal: number,
    data: Date,
    descricao: string,
  ) {
    this.codigo = codigo;
    this.nome = nome;
    this.custoMensal = custoMensal;
    this.data = data;
    this.descricao = descricao;
  }
}
