console.log("JS caricato");

const button = document.querySelector('button');
const form = document.querySelector('#profilo');
console.log('button')

button.addEventListener('submit', (event) => {
    event.preventDefault() // Previene l'invio predefinito del form
    const inputs = form.querySelectorAll('input'); // Seleziona tutti gli input nel form

})

