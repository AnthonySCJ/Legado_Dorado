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

function insertarNavbar() {
    const contenedor = document.getElementById("navbar");
    if (contenedor) {
        contenedor.innerHTML = NAVBAR_HTML;
    }
}

insertarNavbar();

if (typeof iniciarNavbar === "function") {
    iniciarNavbar();
}