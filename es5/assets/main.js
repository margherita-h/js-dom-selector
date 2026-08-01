console.log("JS caricato");

const btn = document.querySelector('#theme-switch');

btn.addEventListener("click", () => {
    document.querySelector('body').classList.toggle('dark-mode');
})
//Quando clicchiamo sul pulsante button -> intercettiamo il click
//e al click selezioniamo body e gli diciamoe gli diciamo alla lista delle classi
// fai il toggle di dark mode (toggle: se non c'è lo aggiunge, se c'è lo toglie)