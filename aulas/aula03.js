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

console.log(`Nome do primeiro requerente: ${processos[0].requerente.nome}`);   
console.log(`Número do segundo processo: ${processos[1].numeroProcesso}`);
console.log(`Total de processos: ${processos.length}`); 