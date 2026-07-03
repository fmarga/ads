import promptsync from 'prompt-sync';
const prompt = promptsync({ sigint: true });

import * as CadastroClientes from "./clientes/CadastroClientes.js";
import * as RegistroES from "./estacionamento/RegistroEntradaSaida.js";
import * as Estudante from "./clientes/Estudante.js";
import * as Empresa from "./clientes/Empresa.js";
import * as Professor from "./clientes/Professor.js";
import * as Relatorios from "./relatorios/Relatorios.js";

class App{
    #cadastro;
    #registro;
    #relatorios;
    
    constructor(){
        this.#cadastro = new CadastroClientes.CadastroClientes();
        this.#registro = new RegistroES.RegistroEntradaSaida();
        this.#relatorios = new Relatorios.Relatorios(this.#registro);
    }

    executar(){
        // implementação do menu de interação com o usuário, utilizando prompt-sync para entrada de dados
        let fim = false;
        while (!fim) {
            this.#exibirMenu();
            let opcao = Number(prompt('Opção: '));
            try{
                switch(opcao){
                    case 1: this.#adicionarCliente(); break;
                    case 2: this.#buscarCliente(); break;
                    case 3: this.#listarClientes(); break;
                    case 4: this.#adicionarPlaca(); break;
                    case 5: this.#removerPlaca(); break;
                    case 6: this.#registrarEntrada(); break;
                    case 7: this.#registrarSaida(); break;
                    case 8: this.#pagarDebito(); break;
                    case 9: this.#relatoriosGerenciais(); break;
                    case 10:
                        fim = true;
                        console.log('Encerrando o sistema. Até mais!');
                        break;
                    default: 
                        console.log('Opção inválida. Por favor, tente novamente.');
                }
            } catch (error) {
                console.log('Erro: ' + error.message);
            }
            console.log('\n\n');
        }
    }

    // metodos privados para cada opção do menu, para organizar melhor o código e separar as responsabilidades
    #exibirMenu(){
        console.log('Sistema de Controle de Estacionamento');
        console.log("1. Adicionar cliente");
        console.log("2. Procurar cliente por ID");
        console.log("3. Listar clientes");
        console.log("4. Cadastrar placa de veículo à cliente");
        console.log("5. Remover placa de veículo de cliente");
        console.log("6. Registrar entrada de veículo");
        console.log("7. Registrar saída de veículo");
        console.log("8. Pagar débito de cliente");
        console.log("9. Relatórios gerenciais");
        console.log("10. Sair");
        console.log('---------------');
    }

    #adicionarCliente(){
        console.log('Cadastro de Clientes');
        console.log('------------------');
        console.log('Digite o tipo de cliente que você deseja cadastrar:');
        console.log("1. Estudante");
        console.log("2. Professor");
        console.log("3. Empresa");
        let tipoCliente = Number(prompt('Tipo de cliente: '));
        let id = prompt('ID (CPF ou CNPJ): ');
        let nome = prompt('Nome: ');
        let novoCliente;
        try {
            switch(tipoCliente) {
                case 1:
                    let saldoInicial = Number(prompt('Saldo inicial: '));
                    novoCliente = new Estudante.Estudante(id, nome, saldoInicial);
                    break;
                case 2:
                    novoCliente = new Professor.Professor(id, nome);
                    break;
                case 3:
                    novoCliente = new Empresa.Empresa(id, nome);
                    break;
                default:
                    throw new Error("Tipo de cliente inválido. Deve ser 1 (Estudante), 2 (Professor) ou 3 (Empresa).");
            }
            this.#cadastro.adicionarCliente(novoCliente);
            console.log('Cliente adicionado com sucesso!');
            console.log('------------------');
            console.log('\n');
        }catch (error) {
            console.log('Erro ao cadastrar cliente: ' + error.message);
            console.log('\n');
        }
    }

    #buscarCliente(){
        let clienteId = prompt('Digite o ID do cliente para busca: ');
        let cliente = this.#cadastro.buscarCliente(clienteId);
        if (cliente) {
            console.log(`Cliente encontrado: ID: ${cliente.id}, Nome: ${cliente.nome}, Tipo: ${cliente.constructor.name}`);
        } else {
            console.log('Cliente não encontrado com ID: ' + clienteId);
        }
        console.log('\n');
    }

    #listarClientes(){
        let clientes = this.#cadastro.listarClientes();
        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado.');
        } else {
            console.log('Clientes cadastrados:');
            clientes.forEach(cliente => {
                console.log(`ID: ${cliente.id}, Nome: ${cliente.nome}, Tipo: ${cliente.constructor.name}, Placas Cadastradas: ${cliente.placas.join(', ') || 'Nenhuma'}`);
            });
            console.log('\n');
        }
    }

    #adicionarPlaca(){
        let clienteId = prompt('Digite o ID do cliente para adicionar a placa: ');
        let placa = prompt('Digite a placa do veículo: ');
        try {
            this.#cadastro.adicionarPlacaAoCliente(clienteId, placa);
            console.log('Placa adicionada com sucesso ao cliente!');
        } catch (error) {
            console.log('Erro ao adicionar placa: ' + error.message);
        }
        console.log('\n');
    }

    #removerPlaca(){
        let clienteId = prompt('Digite o ID do cliente para remover a placa: ');
        let placa = prompt('Digite a placa do veículo: ');
        try {
            this.#cadastro.removerPlacaDoCliente(clienteId, placa);
            console.log('Placa removida com sucesso!');
        } catch (error) {
            console.log('Erro ao remover placa: ' + error.message);
        }
        console.log('\n');
    }

    #registrarEntrada(){
        let placa = prompt('Digite a placa do veículo:');
        let ticket = this.#registro.registrarEntrada(placa, this.#cadastro);
        console.log(`Entrada registrada! Ticket #${ticket.id} - Placa ${ticket.placa}`);
    }

    #registrarSaida(){
        let placa = prompt('Digite a placa do veículo:');
        let ticketAtivo = this.#registro.buscarTicket(placa);
        if (!ticketAtivo) {
            console.log('Nenhuma entrada ativa encontrada para a placa: ' + placa);
            return;
        }
        let cliente = this.#cadastro.buscarPorPlaca(placa) || ticketAtivo.cliente;
        let ticket = this.#registro.registrarSaida(placa, cliente);
        console.log(`Saída registrada! Ticket #${ticket.id} - Placa ${ticket.placa} - Valor a ser pago: R$${ticket.valorTotal}`);
    }

    #pagarDebito(){
        console.log('Pagamento de Débito');
        let placa = prompt('Digite a placa do veículo para pagamento: ');
        let ticket = this.#registro.buscarTicketsEncerrados(placa)[0]; // busca o último ticket encerrado para a placa, que deve conter o débito a ser pago
        if (!ticket) {
            console.log('Nenhum débito encontrado para a placa: ' + placa);
            return;
        }
        if (ticket.tipoCliente === 'Professor') {
            throw new Error("Professores não possuem débito para pagar. Verifique o ticket e tente novamente.");
        }
        let valorPago = Number(prompt(`Valor a ser pago: R$${ticket.valorTotal}. Digite o valor do pagamento: `));
        try {
            this.#registro.pagarDebito(placa, ticket, valorPago);
            console.log('Pagamento registrado com sucesso!');
        } catch (error) {
            console.log('Erro ao registrar pagamento: ' + error.message);
        }
        console.log('\n');
    }

    #relatoriosGerenciais(){
        console.log('Relatórios Gerenciais - ainda não implementado');
    }

}

const app = new App();
app.executar();