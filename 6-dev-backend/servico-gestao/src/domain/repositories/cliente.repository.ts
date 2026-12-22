import { ClienteModel } from '../entities/cliente.model.js';

// Contrato de acesso aos dados de clientes
// O domínio depende deste contrato, e não do banco de dados
export abstract class IClienteRepository {
  abstract todos(): Promise<ClienteModel[]>;
  abstract consultaPorCodigo(codigo: number): Promise<ClienteModel | null>;
}
