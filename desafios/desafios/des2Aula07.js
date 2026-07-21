/** * Projeto Escola BFF
 * Aula 7 - Diferença "for" e "find".
 * Exercício find
 *
 * Objetivo:
 * Entender a diferença entre "for" e "find"  */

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
        numero: 90,
        requerente: "Maria",
        valor: 90000
    },

    {
        numero: 86,
        requerente: "Ana",
        valor: 75000
    },

     {
        numero: 102,
        requerente: "Bia",
        valor: 75000
    },

]

const processo = processos.find((p) => {
    return p.numero === 102;
});
console.log("Registro:",processo.numero);
console.log("Requerente:",processo.requerente);
console.log("Valor",processo.valor);
