//Funciones del carrito

const CARRITO_CLAVE = "carrito";
const CARRITO_MAX_POR_PRODUCTO = 99;

function obtenerCarrito() {
    try {
        const datos = JSON.parse(localStorage.getItem(CARRITO_CLAVE));
        if (!Array.isArray(datos)) return [];
        return datos.filter((item) =>
            item && Number.isInteger(item.id) && Number.isInteger(item.cantidad) && item.cantidad > 0
        );
    } catch (e) {
        return [];
    }
}

function guardarCarrito(carrito) {
    try {
        localStorage.setItem(CARRITO_CLAVE, JSON.stringify(carrito));
    } catch (e) {
        console.error("No se pudo guardar el carrito:", e);
        return false;
    }
    document.dispatchEvent(new CustomEvent("carrito:actualizado"));
    return true;
}

function agregarAlCarrito(id, cantidad = 1) {
    id = Number(id);
    cantidad = Math.floor(Number(cantidad));

    if (!Number.isInteger(id) || !Number.isFinite(cantidad) || cantidad < 1) return false;
    if (typeof buscarProductoPorId === "function" && !buscarProductoPorId(id)) return false;

    const carrito = obtenerCarrito();
    const item = carrito.find((p) => p.id === id);

    if (item) {
        item.cantidad = Math.min(item.cantidad + cantidad, CARRITO_MAX_POR_PRODUCTO);
    } else {
        carrito.push({ id: id, cantidad: Math.min(cantidad, CARRITO_MAX_POR_PRODUCTO) });
    }
    return guardarCarrito(carrito);
}

function cambiarCantidad(id, cantidad) {
    id = Number(id);
    cantidad = Math.floor(Number(cantidad));
    if (!Number.isFinite(cantidad)) return false;

    const carrito = obtenerCarrito();
    const item = carrito.find((p) => p.id === id);
    if (!item) return false;

    item.cantidad = Math.min(Math.max(cantidad, 1), CARRITO_MAX_POR_PRODUCTO);
    return guardarCarrito(carrito);
}

function quitarDelCarrito(id) {
    id = Number(id);
    return guardarCarrito(obtenerCarrito().filter((p) => p.id !== id));
}

function vaciarCarrito() {
    return guardarCarrito([]);
}

function totalArticulos() {
    return obtenerCarrito().reduce((suma, item) => {
        const existe = typeof buscarProductoPorId !== "function" || buscarProductoPorId(item.id);
        return existe ? suma + item.cantidad : suma;
    }, 0);
}

function totalPrecio() {
    return obtenerCarrito().reduce((suma, item) => {
        const p = typeof buscarProductoPorId === "function" ? buscarProductoPorId(item.id) : null;
        return p ? suma + p.precio * item.cantidad : suma;
    }, 0);
}
