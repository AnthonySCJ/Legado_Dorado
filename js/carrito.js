// Dueño: Raúl · Funciones del carrito (localStorage). Se carga en todas las páginas.
// Formato guardado en localStorage["carrito"]: [ { id: 1, cantidad: 2 }, ... ]

const CARRITO_CLAVE = "carrito";
const CARRITO_MAX_POR_PRODUCTO = 99;

/* Lee el carrito. Si los datos están dañados devuelve [] en vez de romper la página. */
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

/* Guarda el carrito y avisa al resto de la página. Devuelve false si no se pudo guardar. */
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

/* Agrega "cantidad" unidades de un producto. Devuelve true si se agregó. */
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

/* Cambia la cantidad de un producto que ya está en el carrito (mínimo 1). */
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

/* Suma de unidades (para el contador del navbar). */
function totalArticulos() {
    return obtenerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
}

/* Suma de precios. Ignora productos que ya no existen en el catálogo. */
function totalPrecio() {
    return obtenerCarrito().reduce((suma, item) => {
        const p = typeof buscarProductoPorId === "function" ? buscarProductoPorId(item.id) : null;
        return p ? suma + p.precio * item.cantidad : suma;
    }, 0);
}
