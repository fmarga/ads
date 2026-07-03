import { validate } from "bycontract";

const tarifaHora = 5
const tarifaDiaria = 15


export class ClienteAvulso{
    #placa;
    #clienteFrequente;

    constructor(placa){
        validate(arguments,["String"])
        this.#placa = placa;
        this.#clienteFrequente = false;
    }

    // implementa Cobranca
    calcularCobranca(ticket){
        let tempo = ticket.tempoDePermanencia();
        if (tempo <= 6) {
            return tarifaHora * tempo;
        } else if(tempo > 6 && ticket.entradaSaidaMesmoDia()){
            return tarifaDiaria;
        } else {
            return tarifaDiaria * ticket.diasDePermanencia();
        }
    }

    // implementa Desconto
    aplicarDesconto(){
        if (this.#clienteFrequente) {
            return 0.2; // 20% de desconto para clientes frequentes
        }
        return 0;
    }

    alterarClienteFrequente(status){
        this.#clienteFrequente = status;
    }

    get placa(){
        return this.#placa;
    }

    get clienteFrequente(){
        if (this.#clienteFrequente) {
            return 'ClienteFrequente';
        }
        return 'ClienteAvulso';
    }
}
