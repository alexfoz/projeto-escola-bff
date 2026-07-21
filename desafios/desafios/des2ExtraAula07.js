/**
 * Projeto Escola BFF
 * Aula 07 - find() + if + Template String
 * Exercício Extra 02
 *
 * Objetivo:
 * - Utilizar find()
 * - Utilizar if
 * - Utilizar Template String
 * - Tratar quando o processo não existe
 */

const processos = [
    {
        numero: 100,
        requerente: "Alex",
        valor: 90000
    },
    {
        numero: 101,
        requerente: "Rose",
        valor: 180000
    },
    {
        numero: 102,
        requerente: "Maria",
        valor: 75000
    },
    {
        numero: 103,
        requerente: "Pedro",
        valor: 210000
    }
];

// Número do processo que desejo localizar
const numeroProcurado = 102;

// Procura o processo
const processo = processos.find((p) => {
    return p.numero === numeroProcurado;
});

console.log("=========================================");
console.log("      Consulta de Processo ITCMD");
console.log("=========================================");

// Verifica se encontrou o processo
if (processo) {

    // Define a classificação
    let classificacao;

    if (processo.valor >= 100000) {
        classificacao = "Auditoria Fiscal";
    } else {
        classificacao = "Fluxo Normal";
    }

    console.log(`Número.........: ${processo.numero}`);
    console.log(`Requerente.....: ${processo.requerente}`);
    console.log(`Valor..........: R$ ${processo.valor}`);
    console.log(`Classificação..: ${classificacao}`);
    console.log(`Situação.......: Processo localizado.`);

} else {

    console.log(`Processo ${numeroProcurado} não foi localizado.`);

}

console.log("=========================================");