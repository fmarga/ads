import { cpf } from "cpf-cnpj-validator";
import { validate } from "bycontract";

import * as Cliente from "./Cliente.js";

const valorCobranca = 10; // valor fixo para cobrança, pode ser ajustado conforme necessário

export class Estudante extends Cliente.Cliente{
    #saldo;

    constructor(id, nome, saldoInicial = 0){
        validate(arguments,["String", "String", "Number"])
        if(!cpf.isValid(id)){
            throw new Error("CPF inválido");
        }
        super(id, nome);
        this.#saldo = saldoInicial;
    }

    carregarSaldo(valor){
        validate(valor,"Number");
        if(valor < 0){
            throw new Error("Valor de depósito deve ser positivo");
        }
        this.#saldo += valor;
        return true;
    }

    debitarSaldo(valor){
        validate(valor,"Number");
        if(valor < 0){
            throw new Error("Valor de débito deve ser positivo");
        }
        this.#saldo -= valor;
        return true;
    }

    get saldo(){
        return this.#saldo; 
    }

    adicionarVeiculo(placa){
        if (this.quantidadeVeiculos() >= 1) {
            throw new Error("Estudante só pode ter um veículo cadastrado");
        }
        return super.adicionarVeiculo(placa);
    }

    //metodo remover veiculo já está na classe Cliente e não precisa ser sobrescrito aqui, pois a regra de remoção é a mesma

    // implementa Cobranca
    calcularCobranca(ticket){
        // Valor fixo se entrada e saída no mesmo dia, caso contrário, cobrar por dia de permanência
        let valor = 0
        if (ticket.entradaSaidaMesmoDia()) {       
            valor = valorCobranca;
        } else {
            valor = valorCobranca * ticket.diasDePermanencia();    
        }
        this.#saldo -= valor;
        return valor;
    }
}
