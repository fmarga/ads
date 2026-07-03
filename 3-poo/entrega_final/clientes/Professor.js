import { cpf } from "cpf-cnpj-validator";
import { validate } from "bycontract";

import * as Cliente from "./Cliente.js";

export class Professor extends Cliente.Cliente{
    constructor(id, nome){
        validate(arguments,["String", "String"])
        if(!cpf.isValid(id)){
            throw new Error("CPF inválido");
        }
        super(id, nome)
    }

    podeEstacionar(veiculosAtivos){
        // se tiver um carro estacionado deve bloquear nova entrada
        if (veiculosAtivos >= 1) {
            return false;
        }
        return true;
    }

    // para professor, cobrança é sempre zero, pois tem direito a estacionamento gratuito
    calcularCobranca(){
        return 0;
    }

    adicionarVeiculo(placa){
        if (this.quantidadeVeiculos() >= 2) {
            throw new Error("Professor só pode ter dois veículos cadastrados");
        }
        return super.adicionarVeiculo(placa);
    }
}