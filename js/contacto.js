// Dueño: Jhoel · Validación del formulario de contacto.

(function () {
    "use strict";

    // Obtiene formulario y controles usados durante el envío asíncrono.
    const formularioContacto = document.getElementById("form-contacto");
    const botonEnviar = formularioContacto?.querySelector("button[type=\"submit\"]");
    const mensajeEstado = document.getElementById("mensaje-exito");
    const enlaceWhatsAppContacto = document.querySelector("[data-whatsapp-contacto]");
    const campoHoneypot = document.getElementById("sitio-web");
    const controlesFormulario = formularioContacto
        ? [...formularioContacto.querySelectorAll("input, textarea, button")]
        : [];
    const tiempoMaximoEnvio = 15000;

    const mensajeWhatsAppContacto = "Hola, Legado Dorado. Me gustaría recibir más información sobre sus productos.";

    function configurarEnlaceWhatsAppContacto() {
        if (!enlaceWhatsAppContacto) return;

        try {
            if (typeof crearEnlaceWhatsApp === "function") {
                enlaceWhatsAppContacto.href = crearEnlaceWhatsApp(mensajeWhatsAppContacto);
                enlaceWhatsAppContacto.target = "_blank";
                enlaceWhatsAppContacto.rel = "noopener noreferrer";
                return;
            }
        } catch (error) {
            // Usa el enlace de información si la configuración compartida no está disponible.
        }

        enlaceWhatsAppContacto.href = "#informacion-contacto";
        enlaceWhatsAppContacto.removeAttribute("target");
        enlaceWhatsAppContacto.removeAttribute("rel");
        enlaceWhatsAppContacto.setAttribute("aria-label", "Ver información de contacto");
    }

    configurarEnlaceWhatsAppContacto();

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
    let enviando = false;

    function mostrarEstado(texto, tipo = "") {
        if (!mensajeEstado) return;

        mensajeEstado.textContent = texto;
        mensajeEstado.classList.toggle("oculto", !texto);
        mensajeEstado.classList.toggle("error", tipo === "error");
        mensajeEstado.classList.toggle("enviando", tipo === "enviando");
    }

    function mensajeParaEstadoHTTP(estado) {
        if (estado === 400 || estado === 422) return "El servicio rechazó los datos enviados. Revisa la información e inténtalo de nuevo.";
        if (estado === 401 || estado === 403) return "El servicio no está autorizado. Contacta al responsable del sitio.";
        if (estado === 429) return "Se alcanzó el límite temporal de envíos. Inténtalo más tarde.";
        if ([500, 502, 503].includes(estado)) return "El servicio no está disponible temporalmente. Inténtalo más tarde.";
        return "El servicio devolvió una respuesta inesperada. Inténtalo más tarde.";
    }

    function errorDeSolicitud(estado) {
        const error = new Error("request-failed");
        error.estado = estado;
        return error;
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
            mostrarEstado();
            camposUsados.add(campo.id);
            validarCampo(nombre);
        });

        campo.addEventListener("blur", () => {
            camposUsados.add(campo.id);
            validarCampo(nombre);
        });
    });

    if (formularioContacto) {
        formularioContacto.addEventListener("submit", async (evento) => {
            evento.preventDefault();

            if (enviando) return;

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

            // El honeypot filtra bots básicos; la protección definitiva queda en el servidor.
            const datos = new FormData(formularioContacto);
            if (String(campoHoneypot?.value || datos.get("_gotcha") || "").trim()) {
                mostrarEstado("No se pudo enviar el mensaje. Inténtalo de nuevo.", "error");
                return;
            }

            const endpoint = formularioContacto.getAttribute("action");
            if (!endpoint) {
                mostrarEstado("No se pudo preparar el envío. Inténtalo de nuevo.", "error");
                return;
            }

            enviando = true;
            formularioContacto.setAttribute("aria-busy", "true");
            controlesFormulario.forEach((control) => { control.disabled = true; });
            if (botonEnviar) {
                botonEnviar.textContent = "Enviando mensaje...";
            }
            mostrarEstado("Enviando mensaje...", "enviando");

            const controlador = new AbortController();
            const temporizador = setTimeout(() => controlador.abort(), tiempoMaximoEnvio);

            try {
                const respuesta = await fetch(endpoint, {
                    method: formularioContacto.method.toUpperCase(),
                    headers: { Accept: "application/json" },
                    body: datos,
                    signal: controlador.signal
                });

                if (!respuesta.ok) throw errorDeSolicitud(respuesta.status);

                try {
                    await respuesta.json();
                } catch (error) {
                    error.codigo = "respuesta-inesperada";
                    throw error;
                }

                formularioContacto.reset();
                camposUsados.clear();
                Object.values(camposContacto).forEach(limpiarError);
                mostrarEstado("¡Mensaje enviado correctamente!");
            } catch (error) {
                if (error.name === "AbortError") {
                    mostrarEstado("La solicitud tardó demasiado. Puede haber sido recibida; no se reintentará automáticamente.", "error");
                } else if (Number.isInteger(error.estado)) {
                    mostrarEstado(mensajeParaEstadoHTTP(error.estado), "error");
                } else if (error.codigo === "respuesta-inesperada") {
                    mostrarEstado("El servicio devolvió una respuesta inesperada. Inténtalo más tarde.", "error");
                } else {
                    mostrarEstado("No se pudo conectar con el servicio. Revisa tu conexión e inténtalo de nuevo.", "error");
                }
            } finally {
                clearTimeout(temporizador);
                enviando = false;
                formularioContacto.removeAttribute("aria-busy");
                controlesFormulario.forEach((control) => { control.disabled = false; });
                if (botonEnviar) botonEnviar.textContent = "Enviar mensaje";
            }
        });
    }
})();
