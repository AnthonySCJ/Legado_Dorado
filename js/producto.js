// Dueño: Raúl · Página de detalle (producto.html?id=3)

const idProducto = Number(obtenerParametroURL("id"));
const producto = buscarProductoPorId(idProducto);

const seccionDetalle = document.getElementById("detalle-producto");
const seccionNoEncontrado = document.getElementById("producto-no-encontrado");

if (!producto) {
    // Producto inexistente: se oculta el detalle y se muestra el aviso
    seccionDetalle.classList.add("oculto");
    seccionNoEncontrado.classList.remove("oculto");
} else {
    document.getElementById("producto-categoria").textContent = capitalizar(producto.categoria);
    document.getElementById("producto-nombre").textContent = producto.nombre;
    document.getElementById("producto-precio").textContent = formatoPrecio(producto.precio);
    document.getElementById("producto-descripcion").textContent = producto.descripcion;

    const imagenPrincipal = document.getElementById("imagen-principal");
    imagenPrincipal.src = producto.imagen;
    imagenPrincipal.alt = producto.nombre;
}

