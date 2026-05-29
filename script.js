// Joaquin Buhid
// Ingeniería Informática
// UCASAL
// Lenguajes III

function val_nombre(){
    const nombre = document.getElementById('nombre');
    const msj_nombre = document.getElementById('msj_nombre');
    const letras_aceptar = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const nombre_procesar = nombre.value.trim();

    if (nombre_procesar === "") {
        msj_nombre.textContent = "El nombre es obligatorio.";
        return false;
    } else if (nombre_procesar.length < 3) {
        msj_nombre.textContent = "El nombre debe tener al menos 3 caracteres.";
        return false;
    } else if (!letras_aceptar.test(nombre_procesar)) {
        msj_nombre.textContent = "El nombre no puede contener números ni caracteres especiales.";
        return false;
    } else {
        return true;
    }
}

function val_dni(){
    const dni = document.getElementById('dni');
    const msj_dni = document.getElementById('msj_dni');
    const dni_procesar = dni.value.trim();

    if (dni_procesar === "") {
        msj_dni.textContent = "El DNI es obligatorio.";
        return false;
    } else if (isNaN(dni_procesar)) {
        msj_dni.textContent = "El DNI debe contener números, sin letras ni símbolos.";
        return false;
    } else if (dni_procesar.length !== 8){
        msj_dni.textContent = "El DNI debe contener exactamente 8 números";
        return false;
    } else {
        msj_dni.textContent = "";
        return true;
    }
}

function val_edad(){
    const fecha_nacimiento = document.getElementById('fecha_nac');
    const msj_fecha_nacimiento = document.getElementById('msj_fecha_nacimiento');
    
    if (fecha_nacimiento.value === "") {
        msj_fecha_nacimiento.textContent = "La fecha de nacimiento es obligatoria.";
        return false;
    }

    const fecha_procesar = new Date(fecha_nacimiento.value);
    const anio = fecha_procesar.getFullYear();
    const edad = 2026 - anio;

    if (edad < 18){
        msj_fecha_nacimiento.textContent = "Debe ser mayor de 18 años para ingresar el formulario."; // Añadido .textContent
        return false;
    } else {
        return true;
    }
}

document.getElementById('formInscripcion').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nombreValido = val_nombre();
    const emailValido = val_dni();
    const edadValido = val_edad();

    if (nombreValido && emailValido && edadValido) {
        document.getElementById("gracias").textContent = "Gracias por rellenar el formulario";
    } else {
        document.getElementById("gracias").textContent = "";
    }
});

document.getElementById('btnPreguntas').addEventListener('click', function() {
    let resp1 = prompt("1. ¿Cuál es tu nacionalidad?");
    let resp2 = prompt("2. ¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    let resp3 = prompt("3. ¿Por qué elegiste esta carrera?");

    function procesarRespuesta(respuesta) {
        if (respuesta === null || respuesta.trim() === "") {
            return "El usuario no respondió";
        }
        return respuesta.trim();
    }

    const respuesta1 = procesarRespuesta(resp1);
    const respuesta2 = procesarRespuesta(resp2);
    const respuesta3 = procesarRespuesta(resp3);

    const contenedorResultado = document.getElementById('resultadoPreguntas');
    contenedorResultado.innerHTML = `
        <div class="bloque-respuestas">
            <h4>Resultados del Cuestionario:</h4>
            <p><strong>Pregunta 1 (Nacionalidad):</strong> ${respuesta1}</p>
            <p><strong>Pregunta 2 (Nivel):</strong> ${respuesta2}</p>
            <p><strong>Pregunta 3 (Motivo):</strong> ${respuesta3}</p>
        </div>
    `;
});