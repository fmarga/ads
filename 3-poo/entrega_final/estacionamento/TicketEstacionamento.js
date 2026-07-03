import * as Cobranca from "../descontos/Cobranca.js";
import * as Desconto from "../descontos/Desconto.js";

export class TicketEstacionamento{
    #id;
    #placa;
    #dataHoraEntrada;
    #dataHoraSaida;
    #valor;
    #desconto;
    #valorTotal;
    #valorPago;
    #cliente;
    #tipoCliente;

    constructor(id, placa, cliente){
        this.#id = id;
        this.#placa = placa;
        this.#dataHoraEntrada = new Date();
        this.#dataHoraSaida = null;
        this.#valor = 0;
        this.#desconto = 0;
        this.#valorTotal = 0;
        this.#valorPago = 0;
        this.#cliente = cliente;
        this.#tipoCliente = cliente.constructor.name;
    }

    get cliente(){
        return this.#cliente;
    }

    get id(){
        return this.#id;
    }

    registrarSaida(dataHoraSaida){
        this.#dataHoraSaida = dataHoraSaida;
    }

    definirCobranca(cliente){
        let cobranca = 0
        let desconto = 0
        if (Cobranca.precisaPagar(cliente)){
            cobranca = cliente.calcularCobranca(this);
        }
        if (Desconto.temDesconto(cliente)) {
            desconto = cliente.aplicarDesconto();
        }
        this.#valor = cobranca;
        this.#desconto = desconto;
        this.#valorTotal = cobranca * (1 - desconto);
        return this.#valorTotal;
    }

    get placa(){
        return this.#placa;
    }

    get dataHoraEntrada(){
        return this.#dataHoraEntrada;
    }

    get dataHoraSaida(){
        return this.#dataHoraSaida;
    }

    get valor(){
        return this.#valor;
    }

    get desconto(){
        return this.#desconto;
    }

    get valorTotal(){
        return this.#valorTotal;
    }

    get valorPago(){
        return this.#valorPago;
    }

    set valorPago(valor){
        this.#valorPago = valor;
    }

    get tipoCliente(){
        return this.#tipoCliente;
    }

    tempoDePermanencia(){
        if (!this.#dataHoraSaida){
            throw new Error("Saída ainda não registrada para este ticket.");
        }
        const duracaoHoras = Math.ceil((this.#dataHoraSaida - this.#dataHoraEntrada) / (1000 * 60 * 60));
        return duracaoHoras;
    }

    diasDePermanencia(){
        if (!this.#dataHoraSaida){
            throw new Error("Saída ainda não registrada para este ticket.");
        }
        const duracaoDias = Math.ceil((this.#dataHoraSaida - this.#dataHoraEntrada) / (1000 * 60 * 60 * 24));
        return duracaoDias;
    }

    entradaSaidaMesmoDia(){
        if (!this.#dataHoraSaida){
            throw new Error("Saída ainda não registrada para este ticket.");
        }
        return this.#dataHoraEntrada.toDateString() === this.#dataHoraSaida.toDateString();
    }


}