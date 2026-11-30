// Dueño: Raúl · Dibuja la página carrito.html

const cuerpoTabla = document.getElementById("carrito-items");
const totalElemento = document.getElementById("carrito-total");
const bloqueVacio = document.getElementById("carrito-vacio");
const bloqueContenido = document.getElementById("carrito-contenido");

function dibujarCarrito() {
    const carrito = obtenerCarrito();

    // Carrito vacío: se muestra el aviso y se oculta la tabla
    if (carrito.length === 0) {
        bloqueVacio.classList.remove("oculto");
        bloqueContenido.classList.add("oculto");
        return;
    }

    bloqueVacio.classList.add("oculto");
    bloqueContenido.classList.remove("oculto");

    let total = 0;

    cuerpoTabla.innerHTML = carrito
        .map((item) => {
            const p = buscarProductoPorId(item.id);
            if (!p) return ""; // el producto ya no existe
            const subtotal = p.precio * item.cantidad;
            total += subtotal;
            return `
                <tr>
                    <td>${p.nombre}</td>
                    <td>${formatoPrecio(p.precio)}</td>
                    <td>${item.cantidad}</td>
                    <td>${formatoPrecio(subtotal)}</td>
                    <td></td>
                </tr>`;
        })
        .join("");

    totalElemento.textContent = formatoPrecio(total);
}

dibujarCarrito();

