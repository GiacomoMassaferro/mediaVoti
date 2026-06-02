# Esercizio 10

Chiedi all'utente di inserire i suoi voti. Stampa la media.

# Ragionamento

- dichiaro variabile fine=false;
- dichiaro variabile voto=0;
- dichiaro variabile contatore=0;
- dichiaro variabile somma=0;
- dichiaro variabile "controllo";
- FINCHE' fine===false
    - chiedo all'utente di inserire un voto;
    - chiedo all'utente se ha altri voti e di rispondere solo si o no impostando la variabile "controllo" con il valore della risposta;
    - SE controllo===no
        - fine=true;
    - somma= somma+voto;
    - contatore++;
- dichiaro variabile media= somma/contatore;
- stampo media;