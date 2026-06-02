let fine = false;
let voto = 0;
let contatore = 0;
let somma = 0;
let controllo;

while (fine === false) {
    voto = Number(prompt("inserisci il tuo voto"));
    somma = Number(somma + voto);
    contatore = Number(contatore + 1);
    controllo = prompt("hai altri voti?");
    if (controllo == "no") {
        fine = true;
        let media = Number(somma / contatore);
        console.log("La tua media è:" + media);
    }
}
