import { validate } from 'bycontract';

export class Cliente{
    #id;
    #nome;
    #placas;

    constructor(id, nome){
        validate(arguments,["String", "String"])
        this.#id = id
        this.#nome = nome
        this.#placas = new Set();    
    }

    adicionarVeiculo(placa){
       return this.#placas.add(placa);
    }

    removerVeiculo(placa){
        for(let v of this.#placas){
            if(v == placa){
                this.#placas.delete(v);
            }
        }
    }

    quantidadeVeiculos(){
        return this.#placas.size;
    }

    podeEstacionar(){
        return this.#placas.size > 0;
    }

    // implementa Cobranca
    calcularCobranca(){
        return 0;
    }

    // implementa Desconto
    aplicarDesconto(){
        return 0;
    }

    possuiPlaca(placa){
        return this.#placas.has(placa);
    }

    get placas(){
        return Array.from(this.#placas);
    }

    get id(){
        return this.#id;
    }

    get nome(){
        return this.#nome;
    }
}
