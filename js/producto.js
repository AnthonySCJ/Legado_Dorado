// Dueño: Raúl · Página de detalle (producto.html?id=3)

const idProducto = Number(obtenerParametroURL("id"));
const producto = buscarProductoPorId(idProducto);
const contenedor = document.getElementById("producto-detalle");

if (!producto) {
    contenedor.innerHTML = "<p>Producto no encontrado.</p>";
} else {
    contenedor.innerHTML = `
        <h1>${producto.nombre}</h1>
        <p>${formatoPrecio(producto.precio)}</p>`;
}

