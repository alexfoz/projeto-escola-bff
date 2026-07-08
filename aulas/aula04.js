const processos = [
    {
        numeroProcesso: '10',
        requerente: {
            nome: 'João da Silva',
            cpf: '123.456.789-00'   
        }
    },
    {
        numeroProcesso: '11',
        requerente: {
            nome: 'Maria da Silva',
            cpf: '987.654.321-00'
        }
    }
];

/*function mostrarRequerente(processo) {
    console.log(`Requerente: ${processo.requerente.nome}`);
}
mostrarRequerente(processos[0]); // Chamada da função para o primeiro processo 
mostrarRequerente(processos[1]); // Chamada da função para o segundo processo  */

/*Desafio 3 */

function obterNumeroProcesso(processo) {
    return processo.numeroProcesso;
}

const numero = obterNumeroProcesso(processos[1]); // Chamada da função para o segundo processo

console.log(numero); // Saída: 11   
