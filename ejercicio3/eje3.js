// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos del DOM
    const form = document.getElementById('registroForm');
    const btnGuardar = document.getElementById('btnGuardar');
    const btnJson = document.getElementById('btnJson');
    const resultado = document.getElementById('resultado');
    
    const inputCedula = document.getElementById('cedula');
    const inputNombre = document.getElementById('nombre');
    const inputApellido = document.getElementById('apellido');
    
    // Función para validar campos
    function validarCampos() {
        const cedula = inputCedula.value.trim();
        const nombre = inputNombre.value.trim();
        const apellido = inputApellido.value.trim();
        
        // Resetear errores
        inputCedula.classList.remove('error');
        inputNombre.classList.remove('error');
        inputApellido.classList.remove('error');
        
        let valido = true;
        
        if (!cedula) {
            inputCedula.classList.add('error');
            valido = false;
        }
        
        if (!nombre) {
            inputNombre.classList.add('error');
            valido = false;
        }
        
        if (!apellido) {
            inputApellido.classList.add('error');
            valido = false;
        }
        
        return valido;
    }
    
    // Función para mostrar mensaje
    function mostrarMensaje(mensaje, tipo) {
        resultado.innerHTML = mensaje;
        resultado.className = 'resultado show ' + tipo;
    }
    
    // Función para obtener datos del formulario
    function obtenerDatos() {
        return {
            cedula: inputCedula.value.trim(),
            nombre: inputNombre.value.trim(),
            apellido: inputApellido.value.trim()
        };
    }
    
    // Evento del botón Guardar
    btnGuardar.addEventListener('click', function() {
        if (!validarCampos()) {
            mostrarMensaje('Por favor, complete todos los campos.', 'error');
            return;
        }
        
        const datos = obtenerDatos();
        const datosJson = JSON.stringify(datos, null, 2);
        
        mostrarMensaje(
            `<strong>Datos guardados exitosamente:</strong><pre>${datosJson}</pre>`,
            'success'
        );
        
        console.log('Datos guardados:', datos);
    });
    
    // Evento del botón JSON
    btnJson.addEventListener('click', function() {
        if (!validarCampos()) {
            mostrarMensaje('Por favor, complete todos los campos antes de generar el JSON.', 'error');
            return;
        }
        
        const datos = obtenerDatos();
        const datosJson = JSON.stringify(datos, null, 2);
        
        mostrarMensaje(
            `<strong>Objeto en formato JSON:</strong><pre>${datosJson}</pre>`,
            'success'
        );
        
        console.log('JSON generado:', datosJson);
    });
    
    // Limpiar errores cuando el usuario escribe
    [inputCedula, inputNombre, inputApellido].forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('error');
        });
    });
});