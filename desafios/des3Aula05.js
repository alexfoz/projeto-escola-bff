const processo = {

    numero: 200,
    tipo: "Doação",
    valor: 101000

};

 /*   if (processo.tipo === "Doação" && processo.valor > 100000)
    console.log("Encaminhar o processo para análise.")

 else {
    console.log("Seguir fluxo normal.")
};*/

if (processo.tipo === "Doação" && processo.valor > 100000) {

    console.log("Encaminhar o processo para análise.");

} else {

    console.log("Seguir fluxo normal.");

}