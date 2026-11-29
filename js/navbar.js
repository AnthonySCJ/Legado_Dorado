// js/navbar.js
// Dueño: Ernesto
// Comportamiento del menú del navbar.

function marcarPaginaActiva() {
    let pagina = document.body.dataset.pagina;

    if (pagina === "producto") {
        pagina = "catalogo";
    }

    const enlace = document.querySelector(`.menu a[data-pagina="${pagina}"]`);
    if (enlace) {
        enlace.classList.add("activo");
        enlace.setAttribute("aria-current", "page");
    }
}

function iniciarNavbar() {
    const boton = document.querySelector(".btn-menu");
    const menu = document.getElementById("menu-principal");

    if (!boton || !menu) return;

    function cerrarMenu() {
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Abrir menú");
    }

    boton.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", cerrarMenu);
    });

    marcarPaginaActiva();
}