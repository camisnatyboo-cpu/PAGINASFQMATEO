

// Generamos el número secreto (1 al 10)
let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function verificarIntento() {
    // Seleccionamos el input del juego (el que es tipo "number")
    const inputJuego = document.querySelector('input#numeroUsuario');
    const mensaje = document.getElementById("mensajeJuego");
    
    // Convertimos el valor a número
    const intento = parseInt(inputJuego.value);

    // Validaciones
    if (isNaN(intento)) {
        mensaje.innerText = "⚠️ Por favor, escribe un número.";
        mensaje.style.color = "orange";
        return;
    }

    // Comparación lógica
    if (intento === numeroSecreto) {
        mensaje.innerText = "¡FELICIDADES! 🎉 Adivinaste el número.";
        mensaje.style.color = "green";
        
        // Reinicio automático para que sigan jugando
        setTimeout(() => {
            numeroSecreto = Math.floor(Math.random() * 10) + 1;
            mensaje.innerText = "He pensado otro número. ¡Adivina!";
            mensaje.style.color = "black";
            inputJuego.value = "";
        }, 3000);

    } else if (intento < numeroSecreto) {
        mensaje.innerText = "Más alto... ↑";
        mensaje.style.color = "red";
    } else {
        mensaje.innerText = "Más bajo... ↓";
        mensaje.style.color = "red";
    }
}