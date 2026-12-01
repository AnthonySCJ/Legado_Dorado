document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const boton = document.querySelector(".btn-menu");
    const menu = document.getElementById("menu-principal");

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

    function actualizarContadorCarrito() {
        const contador = document.getElementById("carrito-contador");
        if (!contador || typeof totalArticulos !== "function") return;

        const total = totalArticulos();
        contador.textContent = total;
        contador.classList.toggle("oculto", total === 0);

        const enlace = contador.closest("a");
        if (enlace) {
            if (total > 0) {
                enlace.setAttribute("aria-label", `Carrito, ${total} ${total === 1 ? "artículo" : "artículos"}`);
            } else {
                enlace.removeAttribute("aria-label");
            }
        }
    }

    function actualizarSombra() {
        if (navbar) {
            navbar.classList.toggle("con-sombra", window.scrollY > 10);
        }
    }

    function cerrarMenu() {
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Abrir menú");
    }

    marcarPaginaActiva();

    actualizarContadorCarrito();
    document.addEventListener("carrito:actualizado", actualizarContadorCarrito);

    window.addEventListener("scroll", actualizarSombra);
    actualizarSombra();

    if (!boton || !menu) return;

    boton.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", cerrarMenu);
    });
});