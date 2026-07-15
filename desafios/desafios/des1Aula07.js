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

        for (let i = 0; i < processos.length; i++) {

            const processo = processos[i];

            if (processo.numero == 102) {

                console.log(processo.numero);
                console.log(processo.requerente);
                console.log(processo.valor);

            } else {
                console.log("Registro não encontrado");
            }
            
        }