import { validate } from "bycontract";

import * as Cliente from "./Cliente.js";

export class CadastroClientes{
    #clientes;

    constructor(){
        this.#clientes = new Map();
    }

    adicionarCliente(cliente){
        // validar se é do tipo cliente
        validate(cliente, Cliente.Cliente);
        if(this.#clientes.has(cliente.id)){
            throw new Error("Cliente com ID já existe: " + cliente.id);
        }
        this.#clientes.set(cliente.id, cliente);
    }

    buscarCliente(id){
        return this.#clientes.get(id) || null;
    }

    removerCliente(id){
        if(!this.#clientes.has(id)){
            throw new Error("Cliente com ID não encontrado: " + id);
        }
        this.#clientes.delete(id);
    }

    listarClientes(){
        return Array.from(this.#clientes.values());
    }

    adicionarPlacaAoCliente(id, placa){
        let cliente = this.buscarCliente(id);
        if (!cliente){
            throw new Error("Cliente com ID não encontrado: " + id);
        }
        cliente.adicionarVeiculo(placa);
    }

    removerPlacaDoCliente(id, placa){
        let cliente = this.buscarCliente(id);
        if (!cliente){
            throw new Error("Cliente com ID não encontrado: " + id);
        }
        if (!cliente.possuiPlaca(placa)){
            throw new Error("Cliente com ID " + id + " não possui a placa: " + placa);
        }
        cliente.removerVeiculo(placa);
    }

    // metodo para buscar cliente por placa, utilizado no registro de entrada para associar o ticket ao cliente correto
    buscarPorPlaca(placa){
        for(let cliente of this.#clientes.values()){
            if(cliente.possuiPlaca(placa)){
                return cliente;
            }
        }
        return null;
    }

    salvarEmCSV(){
        const dados = [];
        const header = ['id', 'nome', 'profOuSaldoOuDebito', 'tipo', 'placas'];

        for (const [id, cliente] of this.#clientes) {
            const tipo = cliente.constructor.name;
            dados.push({
                id: cliente.id,
                tipo: tipo,
                nome: cliente.nome,
                documento: cliente.documento || '',
                placas: [...cliente.veiculos].join(','),
                saldo: cliente instanceof Estudante ? cliente.saldo : '',
                saldoDevedor: cliente instanceof Estudante ? cliente.saldoDevedor : '',
                inadimplente: cliente instanceof Estudante ? cliente.inadimplente : ''
            });
        }
    }
}