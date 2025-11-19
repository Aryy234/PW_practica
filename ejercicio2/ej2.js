// Variables globales del juego
let puntaje = 0;
let intentos = 0;
const RESPUESTA_CORRECTA = "excadrill";

// Elementos del DOM
const elementoPuntaje = document.getElementById("puntaje");
const elementoIntentos = document.getElementById("intentos");
const imagenSilueta = document.getElementById("pokemon-silueta");
const imagenVisible = document.getElementById("pokemon-visible");
const mensajeCorrecto = document.getElementById("mensaje-correcto");
const mensajeIncorrecto = document.getElementById("mensaje-incorrecto");
const botonesPokemon = document.querySelectorAll(".btn-pokemon");
const botonReiniciar = document.getElementById("btn-reiniciar");

// Función para actualizar la visualización del puntaje
function actualizarPuntaje() {
    elementoPuntaje.textContent = `Puntaje: ${puntaje}`;
}

// Función para actualizar la visualización de intentos
function actualizarIntentos() {
    elementoIntentos.textContent = `Intentos: ${intentos}`;
}

// Función para ocultar mensajes
function ocultarMensajes() {
    mensajeCorrecto.classList.add("oculto");
    mensajeIncorrecto.classList.add("oculto");
}

// Función para calcular puntaje según el intento
function calcularPuntaje() {
    if (intentos === 1) {
        return 5;
    } else if (intentos === 2) {
        return 3;
    } else if (intentos === 3) {
        return 1;
    }
    return 0;
}

// Función para manejar respuesta correcta
function manejarRespuestaCorrecta() {
    ocultarMensajes();
    mensajeCorrecto.classList.remove("oculto");
    
    // Mostrar imagen visible y ocultar silueta
    imagenSilueta.classList.add("oculto");
    imagenVisible.classList.remove("oculto");
    
    // Sumar puntaje según el intento
    puntaje += calcularPuntaje();
    actualizarPuntaje();
    
    // Deshabilitar botones después de respuesta correcta
    deshabilitarBotones();
}

// Función para manejar respuesta incorrecta
function manejarRespuestaIncorrecta() {
    ocultarMensajes();
    mensajeIncorrecto.classList.remove("oculto");
    
    // Si se alcanzaron 3 intentos, reiniciar el juego
    if (intentos >= 3) {
        setTimeout(() => {
            reiniciarJuego();
        }, 2000);
    }
}

// Función para deshabilitar los botones de Pokémon
function deshabilitarBotones() {
    botonesPokemon.forEach(boton => {
        boton.disabled = true;
        boton.style.opacity = "0.5";
        boton.style.cursor = "not-allowed";
    });
}

// Función para habilitar los botones de Pokémon
function habilitarBotones() {
    botonesPokemon.forEach(boton => {
        boton.disabled = false;
        boton.style.opacity = "1";
        boton.style.cursor = "pointer";
    });
}

// Función para manejar la selección de Pokémon
function seleccionarPokemon(event) {
    const pokemonSeleccionado = event.target.dataset.pokemon;
    
    // Incrementar intentos
    intentos++;
    actualizarIntentos();
    
    // Verificar si la respuesta es correcta
    if (pokemonSeleccionado === RESPUESTA_CORRECTA) {
        manejarRespuestaCorrecta();
    } else {
        manejarRespuestaIncorrecta();
    }
}

// Función para reiniciar el juego
function reiniciarJuego() {
    puntaje = 0;
    intentos = 0;
    
    actualizarPuntaje();
    actualizarIntentos();
    
    // Mostrar silueta y ocultar imagen visible
    imagenSilueta.classList.remove("oculto");
    imagenVisible.classList.add("oculto");
    
    ocultarMensajes();
    habilitarBotones();
}

// Event listeners
botonesPokemon.forEach(boton => {
    boton.addEventListener("click", seleccionarPokemon);
});

botonReiniciar.addEventListener("click", reiniciarJuego);

// Inicialización
actualizarPuntaje();
actualizarIntentos();
