
let formulario = document.querySelector('.formulario');
let boton = document.querySelector('.formulario__button');
let numeroIngresado = document.querySelector('.formulario__input'); 
let resultado = document.querySelector('.resultado');

boton.addEventListener('click', (e) => {
    e.preventDefault(); 

    let numero = parseInt(numeroIngresado.value);

    if (isNaN(numero) || numero < 0) {
        resultado.textContent = "Por favor, ingrese un número entero positivo";
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i; 
    }

    resultado.textContent = factorial;
});