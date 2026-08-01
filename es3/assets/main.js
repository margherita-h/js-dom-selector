const button = document.querySelector('button');

console.log('button');
let counter = 0;
/*button.addEventListener('click', function () { //1    //Funzione 1
    button.textContent = 'click:' + counter++;
})
/*un altro modo per farlo con Arrow function       // Funzione 2
function incrementa() {
    button.textContent = 'Click:'+ counter++;
}

### */
button.addEventListener('click', () => {
    button.textContent = 'click:' + counter++;
})


