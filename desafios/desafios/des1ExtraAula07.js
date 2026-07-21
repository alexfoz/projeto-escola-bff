/** * Projeto Escola BFF
 * Aula 07 - ${String}
 * Exercício Extra "string"
 *
 * Objetivo:
 * Esse exercício vai consolidar três conceitos de uma vez:

find();
acesso às propriedades do objeto;
template strings (muito usadas em Node.js, APIs e React).*/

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
        numero: 109,
        requerente: "Maria",
        valor: 75000
    },
    {
        numero: 102,
        requerente: "Pedro",
        valor: 210000
    }
]


const processo = processos.find((p) => {
    return p.numero === 101;
});

/*console.log(`O processo ${processo.numero}, pertence (a) ao requerente ${processo.requerente} e está cadastrado com o valor de ${processo.valor} `);*/

console.log(`O processo ${processo.numero} pertence ao requerente ${processo.requerente} e está cadastrado com o valor de R$ ${processo.valor}.`);
