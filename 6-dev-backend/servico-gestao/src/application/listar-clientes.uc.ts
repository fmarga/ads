import { Injectable } from '@nestjs/common';
import { IClienteRepository } from '../domain/repositories/cliente.repository.js';

// Dados de um cliente devolvidos pela API
export interface ClienteDTO {
  codigo: number;
  nome: string;
  email: string;
}

// Caso de uso: listar todos os clientes cadastrados
@Injectable()
export class ListarClientes_UC {
  constructor(private readonly clienteRepository: IClienteRepository) {}

  async run(): Promise<ClienteDTO[]> {
    const clientes = await this.clienteRepository.todos();
    return clientes.map((cliente) => ({
      codigo: cliente.codigo,
      nome: cliente.nome,
      email: cliente.email,
    }));
  }
}
