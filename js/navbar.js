// js/navbar.js
// Dueño: Ernesto
// Comportamiento del menú del navbar.

function iniciarNavbar() {
    const boton = document.querySelector(".btn-menu");
    const menu = document.getElementById("menu-principal");

    if (!boton || !menu) return;

    boton.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
}