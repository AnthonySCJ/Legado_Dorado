(function () {
    "use strict";
        const mensajeWhatsApp = "Hola, quiero información sobre sus joyas.";

    const navbarHTML = `
<header class="navbar">
    <div class="container navbar-contenido">
        <a href="index.html" class="navbar-logo">Legado <em>Dorado</em></a>

        <nav class="menu" id="menu-principal" aria-label="Navegación principal">
            <ul>
                <li><a href="index.html" data-pagina="inicio">Inicio</a></li>
                <li><a href="catalogo.html" data-pagina="catalogo">Catálogo</a></li>
                <li><a href="nosotros.html" data-pagina="nosotros">Nosotros</a></li>
                <li><a href="como-ayudar.html" data-pagina="como-ayudar">Cómo ayudar</a></li>
                <li><a href="contacto.html" data-pagina="contacto">Contacto</a></li>
                <li><a href="carrito.html" data-pagina="carrito">Carrito<span class="carrito-contador oculto" id="carrito-contador"></span></a></li>
                <li><a href="blog.html" data-pagina="blog">Blog</a></li>
                <li><a href="privacidad.html" data-pagina="privacidad">Privacidad</a></li>
            </ul>
        </nav>

        <button class="btn-menu" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-principal">
            <span></span>
            <span></span>
            <span></span>
        </button>
    </div>
</header>
`;

    function crearFooterHTML() {
        const telefonoEnlace = "tel:" + CONFIG.telefono.replace(/[^\d+]/g, "");
        const whatsappEnlace = crearEnlaceWhatsApp(mensajeWhatsApp);
        const horarioHTML = CONFIG.horario
    .split(" · ")
    .map((tramo) => `<li>${tramo}</li>`)
    .join("");

        return `
<footer class="footer-sitio">
    <div class="container footer-contenido">
        <div class="footer-columna footer-marca">
            <a href="index.html" class="footer-logo">Legado <em>Dorado</em></a>
            <p>${CONFIG.subtitulo}. Piezas simples con significado duradero.</p>
        </div>

        <div class="footer-columna">
            <h4>Explora</h4>
            <ul>
                <li><a href="index.html">Inicio</a></li>
                <li><a href="catalogo.html">Catálogo</a></li>
                <li><a href="nosotros.html">Nosotros</a></li>
                <li><a href="como-ayudar.html">Cómo ayudar</a></li>
                <li><a href="contacto.html">Contacto</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="privacidad.html">Privacidad</a></li>
            </ul>
        </div>

        <div class="footer-columna">
            <h4>Contacto</h4>
            <ul>
                <li>Teléfono: <a href="${telefonoEnlace}">${CONFIG.telefono}</a></li>
                <li>WhatsApp: <a href="${whatsappEnlace}" target="_blank" rel="noopener noreferrer">${CONFIG.telefono}</a></li>
            </ul>
        </div>

        <div class="footer-columna">
            <h4>Horario</h4>
            <ul>
                ${horarioHTML}
            </ul>
        </div>
    </div>

    <div class="footer-faq">
        <div class="container footer-faq-contenido">
            <h4>Preguntas frecuentes</h4>
            <div class="footer-faq-lista">
                <details class="footer-pregunta">
                    <summary>¿Cómo hago un pedido?</summary>
                    <p>Agrega tus joyas al carrito y presiona «Cotizar por WhatsApp»: se abre un mensaje con tu pedido listo para enviar.</p>
                </details>
                <details class="footer-pregunta">
                    <summary>¿Puedo pagar en la página?</summary>
                    <p>No. El carrito es de cotización: te confirmamos el precio final y la forma de pago por WhatsApp.</p>
                </details>
                <details class="footer-pregunta">
                    <summary>¿Puedo cambiar o quitar productos del carrito?</summary>
                    <p>Sí. En la página del carrito puedes cambiar cantidades, quitar productos o vaciarlo.</p>
                </details>
                <details class="footer-pregunta">
                    <summary>¿Con qué materiales trabajan?</summary>
                    <p>Oro, plata y acero, en anillos, collares, aretes y pulseras.</p>
                </details>
                <details class="footer-pregunta">
                    <summary>¿Cuál es el horario de atención?</summary>
                    <p>${CONFIG.horario}</p>
                </details>
                <details class="footer-pregunta">
                    <summary>¿Cómo puedo contactarlos?</summary>
                    <p>Por <a href="${whatsappEnlace}" target="_blank" rel="noopener noreferrer">WhatsApp</a>, por teléfono al ${CONFIG.telefono} o desde la página de <a href="contacto.html">contacto</a>.</p>
                </details>
            </div>
            <a href="preguntas.html" class="footer-faq-enlace">Ver todas las preguntas</a>
        </div>
    </div>

    <div class="footer-inferior">
        <div class="container footer-inferior-contenido">
            <p class="footer-derechos">© ${new Date().getFullYear()} ${CONFIG.nombreTienda}. Todos los derechos reservados.</p>
            <ul class="footer-redes">
                <li><a href="contacto.html#redes-contacto">Redes sociales</a></li>
            </ul>
        </div>
    </div>
</footer>
`;
    }

    function insertar(idContenedor, html) {
        const contenedor = document.getElementById(idContenedor);
        if (contenedor) contenedor.innerHTML = html;
    }

    function insertarBotonWhatsApp() {
        const enlace = document.createElement("a");
        enlace.className = "btn-whatsapp";
        enlace.href = crearEnlaceWhatsApp(mensajeWhatsApp);
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.setAttribute("aria-label", "Escribir a Legado Dorado por WhatsApp");
        enlace.textContent = "WhatsApp";
        document.body.appendChild(enlace);
    }

    function insertarBotonSubir() {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn-subir oculto";
        boton.setAttribute("aria-label", "Volver arriba");
        boton.textContent = "↑";
        document.body.appendChild(boton);

        window.addEventListener("scroll", () => {
            boton.classList.toggle("oculto", window.scrollY < 300);
        });

        boton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

        insertar("navbar", navbarHTML);

    insertar("footer", crearFooterHTML());
    insertarBotonWhatsApp();
    insertarBotonSubir();
})();