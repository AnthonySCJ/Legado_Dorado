// Dueño: Jhoel · Validación del formulario de contacto.

(function () {
    "use strict";

    // Obtiene del DOM el formulario y el mensaje de éxito.
    const formularioContacto = document.getElementById("form-contacto");
    const mensajeExito = document.getElementById("mensaje-exito");

    if (!formularioContacto) return;

    // Guarda referencias a los campos para validarlos sin buscar el DOM repetidamente.
    const camposContacto = {
        nombre: document.getElementById("nombre-completo"),
        correo: document.getElementById("correo-electronico"),
        telefono: document.getElementById("telefono"),
        mensaje: document.getElementById("mensaje")
    };

    // Muestra el error, marca el campo y actualiza su estado accesible.
    function mostrarError(campo, mensaje) {
        const contenedor = campo.closest(".campo");
        const error = document.getElementById(`error-${campo.id}`);

        contenedor.classList.add("error");
        campo.setAttribute("aria-invalid", "true");
        error.textContent = mensaje;
        error.classList.remove("oculto");
    }

    // Oculta el error y restaura el estado visual y accesible del campo.
    function limpiarError(campo) {
        const contenedor = campo.closest(".campo");
        const error = document.getElementById(`error-${campo.id}`);

        contenedor.classList.remove("error");
        campo.setAttribute("aria-invalid", "false");
        error.textContent = "";
        error.classList.add("oculto");
    }

    // Valida nombre completo: longitud, letras y caracteres habituales de nombres.
    function validarNombre(valor) {
        const nombre = valor.trim();

        if (!nombre) return "Escribe tu nombre completo.";
        if (nombre.length < 3) return "El nombre debe tener al menos 3 caracteres.";
        if (nombre.length > 80) return "El nombre no debe superar 80 caracteres.";
        if (!/[A-Za-zÁÉÍÓÚáéíóúÑñÜüÀ-ÿ]/.test(nombre) || !/^[A-Za-zÁÉÍÓÚáéíóúÑñÜüÀ-ÿ' -]+$/.test(nombre)) {
            return "El nombre solo puede contener letras, espacios, apóstrofes o guiones.";
        }

        return "";
    }

    // Valida que el correo tenga texto, usuario, arroba, dominio y extensión.
    function validarCorreo(valor) {
        const correo = valor.trim();
        // La expresión rechaza espacios y exige una estructura básica de correo.
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!correo) return "Escribe tu correo electrónico.";
        if (!formatoCorreo.test(correo)) return "Escribe un correo electrónico válido.";

        return "";
    }

    // Valida teléfonos hondureños de ocho dígitos, con guion y prefijo +504 opcionales.
    function validarTelefono(valor) {
        const telefono = valor.trim();
        const formatoTelefono = /^(?:\+?504[\s-]?)?\d{4}[\s-]?\d{4}$/;

        if (!telefono) return "Escribe tu número de teléfono.";
        if (!formatoTelefono.test(telefono)) return "Escribe 8 dígitos (por ejemplo 9999-9999) o usa el prefijo +504.";

        return "";
    }

    // Valida que el mensaje no esté vacío y tenga entre 10 y 500 caracteres.
    function validarMensaje(valor) {
        const mensaje = valor.trim();

        if (!mensaje) return "Escribe un mensaje.";
        if (mensaje.length < 10) return "El mensaje debe tener al menos 10 caracteres.";
        if (mensaje.length > 500) return "El mensaje no debe superar 500 caracteres.";

        return "";
    }

    // Relaciona cada campo con la función que valida su contenido.
    const validadoresContacto = {
        nombre: validarNombre,
        correo: validarCorreo,
        telefono: validarTelefono,
        mensaje: validarMensaje
    };

    // Registra qué campos ya utilizó el usuario para no mostrar errores antes de tiempo.
    const camposUsados = new Set();

    // Oculta la confirmación cuando el usuario vuelve a completar el formulario.
    function ocultarMensajeExito() {
        if (!mensajeExito) return;

        mensajeExito.textContent = "";
        mensajeExito.classList.add("oculto");
    }

    // Muestra una confirmación local; no significa que se haya enviado el mensaje.
    function mostrarMensajeExito() {
        if (!mensajeExito) return;

        mensajeExito.textContent = "¡Gracias! Tus datos se han validado correctamente.";
        mensajeExito.classList.remove("oculto");
    }

    // Ejecuta el validador correspondiente y muestra o elimina su mensaje de error.
    function validarCampo(nombre) {
        const campo = camposContacto[nombre];

        if (!camposUsados.has(campo.id)) return true;

        const mensajeError = validadoresContacto[nombre](campo.value);

        if (mensajeError) {
            mostrarError(campo, mensajeError);
            return false;
        }

        limpiarError(campo);
        return true;
    }

    // La validación en tiempo real ocurre al escribir y al salir de cada campo.
    Object.entries(camposContacto).forEach(([nombre, campo]) => {
        campo.addEventListener("input", () => {
            ocultarMensajeExito();
            camposUsados.add(campo.id);
            validarCampo(nombre);
        });

        campo.addEventListener("blur", () => {
            camposUsados.add(campo.id);
            validarCampo(nombre);
        });
    });

    if (formularioContacto) {
        // Esta validación es local: no transmite información a un servidor.
        formularioContacto.addEventListener("submit", (evento) => {
            // Evita el envío predeterminado y la recarga de la página.
            evento.preventDefault();
            ocultarMensajeExito();

            let primerCampoInvalido = null;

            Object.entries(camposContacto).forEach(([nombre, campo]) => {
                camposUsados.add(campo.id);
                if (!validarCampo(nombre)) primerCampoInvalido ??= campo;
            });

            // Lleva el foco al primer campo incorrecto para facilitar su corrección.
            if (primerCampoInvalido) {
                primerCampoInvalido.focus();
                return;
            }

            // Si todo es válido, limpia el formulario y restablece sus estados.
            formularioContacto.reset();
            camposUsados.clear();
            Object.values(camposContacto).forEach(limpiarError);
            mostrarMensajeExito();
        });
    }
})();
