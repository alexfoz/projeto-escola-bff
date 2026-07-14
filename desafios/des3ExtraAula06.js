/** * Projeto Escola BFF
 * Aula 06 - Laços de Repetição
 * Exercício Extra
 *
 * Objetivo:
 * Entender a diferença entre i e processos[i]  */

const processos = [

    {
        numero: 100,
        requerente: "João",
        valor: 80000
    },

    {
        numero: 101,
        requerente: "Maria",
        valor: 120000
    },

    {
        numero: 102,
        requerente: "Pedro",
        valor: 95000
    }

];

for  (let i = 0; i < processos.length; i++) {
    console.log(processos[i].numero),
    console.log(processos[i].valor),
    console.log(processos[i].requerente)
    console.log("-*-*-*-*-*-*-*-*-*"); /*gostei da descoberta, aprendi mais uma*/
}

