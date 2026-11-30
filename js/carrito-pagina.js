// Dueño: Raúl · Dibuja la página carrito.html

const lista = document.getElementById("carrito-lista");
const carritoActual = obtenerCarrito();

if (carritoActual.length === 0) {
    document.getElementById("carrito-vacio").classList.remove("oculto");
} else {
    lista.innerHTML = carritoActual
        .map((item) => {
            const p = buscarProductoPorId(item.id);
            if (!p) return ""; // el producto ya no existe
            return `
                <div>
                    <span>${p.nombre}</span>
                    <span>x${item.cantidad}</span>
                    <span>${formatoPrecio(p.precio * item.cantidad)}</span>
                </div>`;
        })
        .join("");
}

