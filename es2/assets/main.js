console.log("script caricato");
const notifica = document.querySelector('#notifica')

const span = document.querySelector('#chiudi');
span.addEventListener('click', () => {
    console.log('cliccato');
    //notifica.style.display = "none";// nascondere, modifica il comportamento del display del css
    notifica.remove(); //elimina completamente un elemento dal DOM dalla pagina
    //si possono usare none/remove si usa di piu remove cosi oducmento rimane leggero
})