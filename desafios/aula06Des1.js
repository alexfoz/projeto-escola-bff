/**
 * Projeto Escola BFF
 * Aula 06 - Laços de Repetição
 * Desafio 01
 *
 * Aluno: Alexandre Hollanda
 * Data: 09/07/2026
 */

const processos = [
    {
        numero: 100,
        tipo: "Doação",
        valor: 80000

    },

    {
        numero: 101,
        tipo: "Doação",
        valor: 250000
    },

    {
        numero: 102,
        tipo: "Herança",
        valor: 180000
    }
 ];

/*for (const processo of processos)
{
    console.log(processo.numero);
}*/

for  (let i = 0; i < processos.length; i++)
{
    console.log(processos[i].numero);
}