/*Descreva o código abaixo completo, como você sendo um professor de programação, explique o que o código faz, e como ele funciona, descrevendo cada linha do código,
 e o que cada linha faz. Claro! Vamos analisar o código fornecido linha por linha, explicando o que cada parte faz.*/

/*1. `const processo = { ... };`  
   Aqui, estamos declarando uma constante chamada `processo` e atribuindo a ela um objeto.
   Este objeto representa um processo legal e contém três propriedades: `numeroProcesso`, `requerente`, e `valorEstimado`.*/

const processo = {
    numeroProcesso: '10',
    requerente: {
        nome: 'João da Silva',
        cpf: '123.456.789-00'
    },
    valorEstimado: 5000.00
};
console.log(processo.requerente.nome,'\n',processo.requerente.cpf); /*exemplo 1 de pesquisa*/ 

console.log(`Nome do requerente: ${processo.requerente.nome }`); /*exemplo de interpolação de string*/      