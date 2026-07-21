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
];

    /*let encontrou = false;

        for (let i = 0; i < processos.length; i++) {

            const processo = processos[i];

            if (processo.numero === 102) {

                encontro = true;

                console.log("Processo encontrado");
                console.log(processo.numero);
                console.log(processo.requerente);
                console.log(processo.valor);

            }
            
        }

        if (encontrou === false) {
            console.log("Registro não encontrado");
        }*/

            // Ainda não encontramos o processo
let encontrou = false;

for (let i = 0; i < processos.length; i++) {

    const processo = processos[i];

    if (processo.numero === 102) {

        encontrou = true;

        console.log("Processo encontrado!");
        console.log("Número:", processo.numero);
        console.log("Requerente:", processo.requerente);
        console.log("Valor:", processo.valor);
    }
}

// Depois que terminou de percorrer o array
if (encontrou === false) {
    console.log("Registro não encontrado.");
}