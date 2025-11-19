// Variables globales
let contadorClicks = 0;
let ultimoSimboloSeleccionado = '';

// Elementos del DOM
const inputFila = document.getElementById('fila');
const inputColumna = document.getElementById('columna');
const btnVer = document.getElementById('btnVer');
const mensaje = document.getElementById('mensaje');
const celdas = document.querySelectorAll('.celda');

// Función principal para manejar el click del botón VER
function manejarClickBoton() {
    const fila = inputFila.value;
    const columna = inputColumna.value;
    
    // Validar que se hayan ingresado ambos valores
    if (!fila || !columna) {
        mostrarMensaje('Por favor, ingresa fila y columna', true);
        return;
    }
    
    // Validar rangos
    const filaNum = parseInt(fila);
    const columnaNum = parseInt(columna);
    
    if (filaNum < 1 || filaNum > 3 || columnaNum < 1 || columnaNum > 3) {
        mostrarMensaje('Los valores deben estar entre 1 y 3', true);
        return;
    }
    
    // Seleccionar la celda correspondiente
    seleccionarCelda(filaNum, columnaNum);
    
    // Limpiar inputs
    inputFila.value = '';
    inputColumna.value = '';
    inputFila.focus();
}

// Función para seleccionar y resaltar una celda
function seleccionarCelda(fila, columna) {
    // Limpiar selecciones anteriores
    celdas.forEach(celda => celda.classList.remove('seleccionada'));
    
    // Encontrar y seleccionar la celda correspondiente
    const celdaSeleccionada = document.querySelector(
        `.celda[data-fila="${fila}"][data-columna="${columna}"]`
    );
    
    if (celdaSeleccionada) {
        celdaSeleccionada.classList.add('seleccionada');
        
        // Obtener el símbolo de la celda
        const simbolo = celdaSeleccionada.textContent;
        
        // Verificar si es el mismo símbolo consecutivamente
        if (simbolo === ultimoSimboloSeleccionado) {
            contadorClicks++;
        } else {
            contadorClicks = 1;
            ultimoSimboloSeleccionado = simbolo;
        }
        
        // Mostrar mensaje de éxito
        mostrarMensaje(`Celda ${simbolo} seleccionada`, false);
        
        // Verificar si se seleccionó 3 veces consecutivas
        if (contadorClicks === 3) {
            mostrarMensaje('¡Felicitaciones!', false);
            contadorClicks = 0;
            ultimoSimboloSeleccionado = '';
        }
    }
}

// Función para mostrar mensajes
function mostrarMensaje(texto, esError) {
    mensaje.textContent = texto;
    mensaje.classList.toggle('error', esError);
}

// Event Listeners
btnVer.addEventListener('click', manejarClickBoton);

// Permitir presionar Enter en los inputs
inputFila.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        inputColumna.focus();
    }
});

inputColumna.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        manejarClickBoton();
    }
});

// Opcional: hacer celdas clicables
celdas.forEach(celda => {
    celda.addEventListener('click', () => {
        const fila = celda.dataset.fila;
        const columna = celda.dataset.columna;
        inputFila.value = fila;
        inputColumna.value = columna;
        manejarClickBoton();
    });
});
