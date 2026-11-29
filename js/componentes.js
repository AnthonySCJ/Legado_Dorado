// js/componentes.js
// Dueño: Ernesto
// Inserta el navbar y el footer en todas las páginas.

const NAVBAR_HTML = `
<header class="navbar">
    <div class="container navbar-contenido">
        <a href="index.html" class="navbar-logo">Legado <em>Dorado</em></a>

        <nav class="menu" id="menu-principal" aria-label="Navegación principal">
            <ul>
                <li><a href="index.html" data-pagina="inicio">Inicio</a></li>
                <li><a href="catalogo.html" data-pagina="catalogo">Catálogo</a></li>
                <li><a href="nosotros.html" data-pagina="nosotros">Nosotros</a></li>
                <li><a href="contacto.html" data-pagina="contacto">Contacto</a></li>
                <li><a href="carrito.html" data-pagina="carrito">Carrito</a></li>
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

// Los datos de contacto y horario son de prueba; en el commit 23
// se conectan con CONFIG de utils.js.
const FOOTER_HTML = `
<footer class="footer-sitio">
    <div class="container footer-contenido">
        <div class="footer-columna footer-marca">
            <a href="index.html" class="footer-logo">Legado <em>Dorado</em></a>
            <p>Joyería artesanal hecha a mano en Honduras. Piezas simples con significado duradero.</p>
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
                <li>Teléfono: +504 0000-0000</li>
                <li>WhatsApp: +504 0000-0000</li>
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
</footer>
`;

function insertarNavbar() {
    const contenedor = document.getElementById("navbar");
    if (contenedor) {
        contenedor.innerHTML = NAVBAR_HTML;
    }
}

function insertarFooter() {
    const contenedor = document.getElementById("footer");
    if (contenedor) {
        contenedor.innerHTML = FOOTER_HTML;
    }
}

insertarNavbar();

// navbar.js define iniciarNavbar(); se llama después de insertar el HTML
if (typeof iniciarNavbar === "function") {
    iniciarNavbar();
}

insertarFooter();