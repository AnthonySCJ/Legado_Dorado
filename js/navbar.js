// js/navbar.js
// Dueño: Ernesto
// Comportamiento del menú del navbar.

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

    // Al tocar cualquier enlace del menú, se cierra
    menu.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", cerrarMenu);
    });
}