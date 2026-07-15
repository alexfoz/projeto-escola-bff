/** * Projeto Escola BFF
 * Aula 04 - Laços de Repetição
 * Exercício Extra "for & if"
 *
 * Objetivo:
 * Entender a diferença entre i e processos[i]  */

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

for (let i = 0; i < processos.length; i++) {
        
        if (processos[i].valor > 100000) {
          
            console.log("Encaminhar para auditor fiscal");
           

        } else {

            console.log("Seguir fluxo normal");
          
        }

         console.log(processos[i].numero);
            console.log(processos[i].requerente);
            console.log(processos[i].valor);
            console.log("--------------------------");
    }