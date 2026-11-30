/* js/inicio.js
   Dueño: Anthony Sabellón
   Lógica de la página de inicio. */

/* Devuelve los productos marcados como destacados.
   Si se pasa un límite, devuelve solo esa cantidad. */
function obtenerDestacados(limite) {
    var destacados = productos.filter(function (p) {
        return p.destacado === true;
    });
    return typeof limite === "number" ? destacados.slice(0, limite) : destacados;
}

/* Precio con formato: usa formatoPrecio de utils.js si ya existe. */
function precioEnTexto(valor) {
    if (typeof formatoPrecio === "function") {
        return formatoPrecio(valor);
    }
    return "L " + valor.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

/* Tarjeta temporal: solo se usa si utils.js todavía no tiene crearTarjetaProducto. */
function tarjetaRespaldo(p) {
    var enlace = "producto.html?id=" + p.id;
    return '<article class="tarjeta-producto">' +
        '<a class="tarjeta-imagen" href="' + enlace + '">' +
        '<img src="' + p.imagen + '" alt="' + p.nombre + '" loading="lazy" />' +
        '</a>' +
        '<div class="tarjeta-cuerpo">' +
        '<p class="tarjeta-categoria">' + p.categoria + '</p>' +
        '<h3 class="tarjeta-nombre"><a href="' + enlace + '">' + p.nombre + '</a></h3>' +
        '<p class="tarjeta-precio">' + precioEnTexto(p.precio) + '</p>' +
        '<a class="btn btn-outline btn-sm" href="' + enlace + '">Ver detalle</a>' +
        '</div>' +
        '</article>';
}

/* Pinta los destacados (máximo 6) dentro de #lista-destacados. */
function mostrarDestacados() {
    var contenedor = document.getElementById("lista-destacados");
    if (!contenedor) {
        return;
    }

    var destacados = obtenerDestacados(6);
    if (destacados.length === 0) {
        contenedor.innerHTML = '<p class="texto-centro">Pronto tendremos piezas destacadas.</p>';
        return;
    }

    var crearTarjeta = typeof crearTarjetaProducto === "function" ? crearTarjetaProducto : tarjetaRespaldo;
    contenedor.innerHTML = destacados.map(function (p) {
        return crearTarjeta(p);
    }).join("");

    if (typeof activarBotonesAgregar === "function") {
        activarBotonesAgregar(contenedor);
    }
}

document.addEventListener("DOMContentLoaded", mostrarDestacados);