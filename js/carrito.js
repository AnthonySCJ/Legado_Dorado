// Dueño: Raúl · Funciones del carrito (localStorage). Se carga en todas las páginas.

function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem("carrito")) || [];
    } catch (e) {
        return [];
    }
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
    const carrito = obtenerCarrito();
    const item = carrito.find((p) => p.id === id);
    if (item) {
        item.cantidad++;
    } else {
        carrito.push({ id: id, cantidad: 1 });
    }
    guardarCarrito(carrito);
}
