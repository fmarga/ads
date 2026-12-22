import { PlanoModel } from '../entities/plano.model.js';

// Contrato de acesso aos dados de planos
// O domínio depende deste contrato, e não do banco de dados
export abstract class IPlanoRepository {
  abstract todos(): Promise<PlanoModel[]>;
  abstract consultaPorCodigo(codigo: number): Promise<PlanoModel | null>;
  // Grava as alterações de um plano já existente
  abstract atualiza(plano: PlanoModel): Promise<PlanoModel>;
}
