import { cnpj } from "cpf-cnpj-validator";
import { validate } from "bycontract";
import * as Cliente from "./Cliente.js";

const valorCobranca = 20; // valor fixo para cobrança, pode ser ajustado conforme necessário
const valorMulta = 0.1; // 10% de multa por dia se estacionado após o período permitido

export class Empresa extends Cliente.Cliente{
    #saldoDevedor;
    #inadimplente;

    constructor(id, nome){
        validate(arguments,["String", "String"])
        if(!cnpj.isValid(id)){
            throw new Error("CNPJ inválido");
        }
        super(id, nome)
        this.#saldoDevedor = 0;
        this.#inadimplente = false;
    }

    pagarDebito(valor){
        validate(valor,"Number");
        if(valor < 0){
            throw new Error("Valor de pagamento deve ser positivo");
        }
        if (valor > this.#saldoDevedor) {
            throw new Error("Valor de pagamento excede o saldo devedor");
        }
        this.#saldoDevedor -= valor;
        if (this.#saldoDevedor == 0) {
            this.#inadimplente = false;
        } else {
            this.#inadimplente = true;
        }
        return true;
    }

    get saldoDevedor(){
        return this.#saldoDevedor;
    }

    get inadimplente(){
        return this.#inadimplente;
    }

    // implementa Cobranca
    calcularCobranca(ticket){
        let valor = 0;
        // Valor fixo se entrada e saída no mesmo dia, caso contrário, cobrar por dia de permanência
        if (ticket.entradaSaidaMesmoDia()) {
            valor = valorCobranca;
        } else {
            valor = valorCobranca * ticket.diasDePermanencia() ;
            let valorFinal = valor + (valor * valorMulta);
            valor = valorFinal;
        }
        this.#saldoDevedor += valor;
        return valor
    }
}