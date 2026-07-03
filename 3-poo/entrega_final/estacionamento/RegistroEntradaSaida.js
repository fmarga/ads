import * as Ticket from "./TicketEstacionamento.js";
import * as Avulso from "../clientes/ClienteAvulso.js";
import * as Professor from "../clientes/Professor.js";
import * as Empresa from "../clientes/Empresa.js";
import * as Estudante from "../clientes/Estudante.js";

export class RegistroEntradaSaida{
    #ticketsAtivos;
    #ticketsEncerrados;
    #bloqueados;
    #frequencia;

    static id = 1;

    constructor(){
        this.#ticketsAtivos = new Map();
        this.#ticketsEncerrados = new Map();
        this.#bloqueados = new Set();  
        this.#frequencia = new Map();
    }

    //registra entrada de veiculo, se não encontrar cliente, cria um cliente avulso, e retorna o ticket criado
    registrarEntrada(placa, cadastroCliente){
        if (this.buscarTicket(placa) != null){
            throw new Error("Já existe um ticket aberto para a placa: " + placa);
        }
        if (this.checarBloqueio(placa)){
            throw new Error("Entrada bloqueada para a placa: " + placa);
        }
        let cliente = cadastroCliente.buscarPorPlaca(placa);

        if (!cliente){
            // se nao encontrar cliente, criar um cliente avulso
            cliente = new Avulso.ClienteAvulso(placa);
            // adiciona ao map de frequencias para controle de descontos
            this.adicionarFrequencia(placa);
        }

        if (cliente instanceof Professor.Professor){
            // checar se já existe um veículo do professor estacionado, se sim, bloquear nova entrada
            if (!cliente.podeEstacionar(this.quantidadeVeiculoPorCliente(cliente.id))) {
                throw new Error("Professor com ID " + cliente.id + " já possui um veículo estacionado. Não é permitido nova entrada.");
            }
        }

        if (cliente instanceof Empresa.Empresa) {
            if (cliente.inadimplente) {
                throw new Error("Empresa com ID " + cliente.id + " está inadimplente. Não é permitido nova entrada.");
            }
        }

        if (cliente instanceof Estudante.Estudante) {
            if (cliente.saldo <= 0) {
                throw new Error("Estudante com ID " + cliente.id + " não possui saldo suficiente. Por favor, carregue o saldo para permitir a entrada.");
            }
        }

        let idTicket = RegistroEntradaSaida.id++;
        
        let ticket = new Ticket.TicketEstacionamento(idTicket, placa, cliente);
        this.#ticketsAtivos.set(placa, ticket);
        return ticket;
    }

    // busca tickets ativos para a placa, se não encontrar, retorna null
    buscarTicket(placa){
        for(let t of this.#ticketsAtivos.values()){
            if(t.placa == placa && t.dataHoraSaida == null){
                return t;
            }
        }
        return null;
    }

    buscarTicketsEncerrados(placa){
        return this.#ticketsEncerrados.get(placa) || [];
    }

    // para clientes avulsos, adiciona frequencia com a finalidade de aplicar desconto para cliente frequente
    adicionarFrequencia(placa){
        let frequencia = this.#frequencia.get(placa) || 0;
        frequencia++;
        this.#frequencia.set(placa, frequencia);
    }

    // valida a frequencia do cliente e altera status para cliente frequente se houver uma frequencia >= 3
    checarFreqClienteAvulso(placa, cliente){
        let frequencia = this.#frequencia.get(placa) || 0;
        if (frequencia >= 3 && cliente instanceof Avulso.ClienteAvulso) {
            cliente.alterarClienteFrequente(true);
        }
        return cliente.clienteFrequente;
    }

    // registrar saida seta a data de saída e calcula o valor total a ser pago
    registrarSaida(placa, cliente){
        let ticket = this.buscarTicket(placa);
        if (!ticket){
            throw new Error("Ticket não encontrado para a placa: " + placa);
        }
        ticket.registrarSaida(new Date());

        if (cliente instanceof Avulso.ClienteAvulso) {
            this.checarFreqClienteAvulso(placa, cliente);
        }
        
        ticket.definirCobranca(cliente)

        this.#ticketsAtivos.delete(placa);

        let encerrados = this.#ticketsEncerrados.get(placa) || [];
        encerrados.push(ticket);
        this.#ticketsEncerrados.set(placa, encerrados);

        
        return ticket;
    }

    bloquearEntrada(placa){
        let ticket = this.buscarTicket(placa);
        if (ticket){
            throw new Error("Não é possível bloquear entrada para a placa: " + placa + " pois já existe um ticket aberto.");
        }
        this.#bloqueados.add(placa);
    }

    desbloquearEntrada(placa){
        this.#bloqueados.delete(placa);
    }

    checarBloqueio(placa){
        if (this.#bloqueados.has(placa)){
            return true;
        }
        return false;
    }

    quantidadeVeiculoPorCliente(idCliente){
        let count = 0;
        for(let ticket of this.#ticketsAtivos.values()){
            if(ticket.cliente.id === idCliente){
                count++;
            }
        }
        return count;
    }

    listarTicketsAtivos(){
        return Array.from(this.#ticketsAtivos.values());
    }

    listarTicketsEncerrados(){
        let todosEncerrados = [];
        for(let tickets of this.#ticketsEncerrados.values()){
            todosEncerrados = todosEncerrados.concat(tickets);
        }
        return todosEncerrados;
    }

    pagarDebito(placa, ticket, valor){
        if (ticket.dataHoraSaida == null) {
            throw new Error("Não é possível pagar débito para um ticket que ainda não teve a saída registrada.");
        }

        ticket.valorPago = valor;
        if (ticket.valorPago < ticket.valorTotal) {
            this.bloquearEntrada(placa);
            console.log(`Valor pago é insuficiente para quitar o débito. Entrada bloqueada para a placa: ${placa}`);
        } else {
            if (this.checarBloqueio(placa)) {
                this.desbloquearEntrada(placa);
                console.log(`Débito quitado. Entrada desbloqueada para a placa: ${placa}`);
            }
        }

    }
}