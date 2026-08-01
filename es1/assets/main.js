console.log("script caricato");
// Dichiarazione di Variabili/costanti
const button = document.querySelector('aggiungi');
const input = document.querySelector('#nuovo articolo')
const list = document.querySelector('#lista')

button.addEventListener("click", function () {
    const inputValue = input.value; // attributo
    if (input.length === 0) {
        return;
    }

    const newItem = document.createElement('li');
    newItem.textcontext = inputValue;
    list.appendChild(newItem);
    console.log(inputValue);
    input.value = "";
    input.focus();
}

)

