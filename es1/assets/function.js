const button = document.querySelector('button');

console.log('button');
let counter = 0;


button.addEventListener('click', () => {   //Funzione 1
    button.textContent = 'click:' + counter++;
})


/* questo modo ocnviene quando utlizziamo la stessa funzione più volte altirmenti si vede molto raramente
button.addEventListener('click', incrementa) // funzione (pulsante che fa incrementa)
button2.addEventListener('click', incrementa)   Funzione 2
function incrementa() {
    button.textContent = 'Click' + counter++;
}  */


//Normalmente si usa la funzione 1 ma quando dobbiamo utillizarla in piu parti
// la stripiamo e usiamo funzione 2 chiamiamo
// function = contatore e di conseguenza Funzione 1 diventa : button.addEventListener('click', contatore)
// contatore non va invocato ma indicato, ricapitaliamo
// function contatore (){
//button.textContent = 'click:' + counter++; }
