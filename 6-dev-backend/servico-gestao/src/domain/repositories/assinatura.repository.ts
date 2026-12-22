import {
  AssinaturaModel,
  NovaAssinatura,
} from '../entities/assinatura.model.js';

// Contrato de acesso aos dados de assinaturas
// O domínio depende deste contrato, e não do banco de dados
export abstract class IAssinaturaRepository {
  abstract todos(): Promise<AssinaturaModel[]>;
  abstract consultaPorCliente(codCli: number): Promise<AssinaturaModel[]>;
  abstract consultaPorPlano(codPlano: number): Promise<AssinaturaModel[]>;
  abstract consultaPorCodigo(codigo: number): Promise<AssinaturaModel | null>;
  // Grava uma nova assinatura e devolve com o código gerado pelo banco
  abstract cadastra(assinatura: NovaAssinatura): Promise<AssinaturaModel>;
  // grava as alterações de uma assinatura existente
  abstract atualiza(assinatura: AssinaturaModel): Promise<AssinaturaModel>;
}
