//Preguntas frecuentes (preguntas.html)


(function () {
    "use strict";

    document.querySelectorAll("[data-config]").forEach((elemento) => {
        const valor = CONFIG[elemento.dataset.config];
        if (valor) elemento.textContent = valor;
    });

    const enlaceWhatsApp = crearEnlaceWhatsApp("Hola, tengo una consulta sobre " + CONFIG.nombreTienda + ".");
    document.querySelectorAll("[data-enlace-whatsapp]").forEach((enlace) => {
        enlace.href = enlaceWhatsApp;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
    });

    function abrirPreguntaDelHash() {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (!id) return;
        const pregunta = document.getElementById(id);
        if (pregunta && pregunta.tagName === "DETAILS") {
            pregunta.open = true;
            pregunta.scrollIntoView({ block: "center" });
        }
    }
    window.addEventListener("hashchange", abrirPreguntaDelHash);
    abrirPreguntaDelHash();
})();
