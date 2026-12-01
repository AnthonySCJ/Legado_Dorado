(function () {
    "use strict";

    const navbarHTML = `
<header class="navbar">
    <div class="container navbar-contenido">
        <a href="index.html" class="navbar-logo">Legado <em>Dorado</em></a>

        <nav class="menu" id="menu-principal" aria-label="Navegación principal">
            <ul>
                <li><a href="index.html" data-pagina="inicio">Inicio</a></li>
                <li><a href="catalogo.html" data-pagina="catalogo">Catálogo</a></li>
                <li><a href="nosotros.html" data-pagina="nosotros">Nosotros</a></li>
                <li><a href="contacto.html" data-pagina="contacto">Contacto</a></li>
                <li><a href="carrito.html" data-pagina="carrito">Carrito<span class="carrito-contador oculto" id="carrito-contador"></span></a></li>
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
        const whatsappEnlace = crearEnlaceWhatsApp("Hola, quiero información sobre sus joyas.");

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
                <li><a href="contacto.html">Contacto</a></li>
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
                <li>Lunes a viernes: 9:00 a.m. – 6:00 p.m.</li>
                <li>Sábados: 9:00 a.m. – 1:00 p.m.</li>
                <li>Domingos: cerrado</li>
            </ul>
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

    insertar("navbar", navbarHTML);

    if (typeof iniciarNavbar === "function") {
        iniciarNavbar();
    }

    insertar("footer", crearFooterHTML());
})();
