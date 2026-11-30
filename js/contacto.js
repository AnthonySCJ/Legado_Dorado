const formularioContacto = document.getElementById("form-contacto");
const mensajeExito = document.getElementById("mensaje-exito");

const camposContacto = {
    nombre: document.getElementById("nombre-completo"),
    correo: document.getElementById("correo-electronico"),
    telefono: document.getElementById("telefono"),
    mensaje: document.getElementById("mensaje")
};

function mostrarError(campo, mensaje) {
    const contenedor = campo.closest(".campo");
    const error = document.getElementById(`error-${campo.id}`);

    contenedor.classList.add("error");
    campo.setAttribute("aria-invalid", "true");
    error.textContent = mensaje;
    error.classList.remove("oculto");
}

function limpiarError(campo) {
    const contenedor = campo.closest(".campo");
    const error = document.getElementById(`error-${campo.id}`);

    contenedor.classList.remove("error");
    campo.setAttribute("aria-invalid", "false");
    error.textContent = "";
    error.classList.add("oculto");
}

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

function validarCorreo(valor) {
    const correo = valor.trim();
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!correo) return "Escribe tu correo electrónico.";
    if (!formatoCorreo.test(correo)) return "Escribe un correo electrónico válido.";

    return "";
}

function validarTelefono(valor) {
    const telefono = valor.trim();
    const formatoTelefono = /^(?:\+504\s?)?\d{8}$/;

    if (!telefono) return "Escribe tu número de teléfono.";
    if (!formatoTelefono.test(telefono)) return "Escribe 8 dígitos o usa el prefijo +504.";

    return "";
}

function validarMensaje(valor) {
    const mensaje = valor.trim();

    if (!mensaje) return "Escribe un mensaje.";
    if (mensaje.length < 10) return "El mensaje debe tener al menos 10 caracteres.";
    if (mensaje.length > 500) return "El mensaje no debe superar 500 caracteres.";

    return "";
}

const validadoresContacto = {
    nombre: validarNombre,
    correo: validarCorreo,
    telefono: validarTelefono,
    mensaje: validarMensaje
};

const camposUsados = new Set();

function ocultarMensajeExito() {
    if (!mensajeExito) return;

    mensajeExito.textContent = "";
    mensajeExito.classList.add("oculto");
}

function mostrarMensajeExito() {
    if (!mensajeExito) return;

    mensajeExito.textContent = "¡Gracias! Tus datos se han validado correctamente";
    mensajeExito.classList.remove("oculto");
}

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
    formularioContacto.addEventListener("submit", (evento) => {
        evento.preventDefault();
        ocultarMensajeExito();

        let primerCampoInvalido = null;

        Object.entries(camposContacto).forEach(([nombre, campo]) => {
            camposUsados.add(campo.id);
            if (!validarCampo(nombre)) primerCampoInvalido ??= campo;
        });

        if (primerCampoInvalido) {
            primerCampoInvalido.focus();
            return;
        }

        formularioContacto.reset();
        camposUsados.clear();
        Object.values(camposContacto).forEach(limpiarError);
        mostrarMensajeExito();
    });
}
