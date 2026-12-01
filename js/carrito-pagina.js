// Dueño: Raúl · Dibuja la página carrito.html

(function () {
    "use strict";

    const cuerpoTabla = document.getElementById("carrito-items");
    const totalElemento = document.getElementById("carrito-total");
    const bloqueVacio = document.getElementById("carrito-vacio");
    const bloqueContenido = document.getElementById("carrito-contenido");
    const btnVaciar = document.getElementById("btn-vaciar");
    const btnCotizar = document.getElementById("btn-cotizar");

    if (!cuerpoTabla || !totalElemento || !bloqueVacio || !bloqueContenido) return;

    /* Devuelve los productos del carrito con sus datos, sin los que ya no existen. */
    function obtenerLineas() {
        return obtenerCarrito()
            .map((item) => ({ producto: buscarProductoPorId(item.id), cantidad: item.cantidad }))
            .filter((linea) => linea.producto);
    }

    function dibujarCarrito() {
        const lineas = obtenerLineas();

        // Carrito vacío: se muestra el aviso y se oculta la tabla
        bloqueVacio.classList.toggle("oculto", lineas.length > 0);
        bloqueContenido.classList.toggle("oculto", lineas.length === 0);
        if (lineas.length === 0) return;

        cuerpoTabla.innerHTML = lineas.map(({ producto: p, cantidad }) => `
            <tr data-id="${p.id}">
                <td data-etiqueta="Producto"><a href="producto.html?id=${p.id}">${p.nombre}</a></td>
                <td data-etiqueta="Precio">${formatoPrecio(p.precio)}</td>
                <td data-etiqueta="Cantidad">
                    <label class="sr-only" for="cantidad-${p.id}">Cantidad de ${p.nombre}</label>
                    <input type="number" id="cantidad-${p.id}" class="carrito-cantidad"
                           value="${cantidad}" min="1" max="99" inputmode="numeric" data-cantidad="${p.id}">
                </td>
                <td data-etiqueta="Subtotal">${formatoPrecio(p.precio * cantidad)}</td>
                <td>
                    <button type="button" class="btn btn-outline btn-sm" data-quitar="${p.id}"
                            aria-label="Quitar ${p.nombre} del carrito">Quitar</button>
                </td>
            </tr>`).join("");

        totalElemento.textContent = formatoPrecio(totalPrecio());
    }

    /* Arma el mensaje de cotización y abre WhatsApp. */
    function cotizarPorWhatsApp() {
        const lineas = obtenerLineas();
        if (lineas.length === 0) {
            mostrarAviso("Tu carrito está vacío");
            return;
        }

        const detalle = lineas.map(({ producto: p, cantidad }) =>
            `• ${cantidad} x ${p.nombre} (${formatoPrecio(p.precio)} c/u)`
        ).join("\n");

        const mensaje = `Hola, quiero cotizar este pedido de ${CONFIG.nombreTienda}:\n\n${detalle}\n\nTotal estimado: ${formatoPrecio(totalPrecio())}`;
        const ventana = window.open(crearEnlaceWhatsApp(mensaje), "_blank", "noopener");

        // Si el navegador bloqueó la ventana emergente, se avisa en lugar de fallar en silencio.
        if (!ventana) mostrarAviso("Permite las ventanas emergentes para abrir WhatsApp");
    }

    // Quitar y cambiar cantidad (un solo listener por tipo de evento)
    cuerpoTabla.addEventListener("click", (e) => {
        const boton = e.target.closest("[data-quitar]");
        if (boton) quitarDelCarrito(boton.dataset.quitar);
    });

    cuerpoTabla.addEventListener("change", (e) => {
        const campo = e.target.closest("[data-cantidad]");
        if (!campo) return;

        const cantidad = Number(campo.value);
        // Validación: solo enteros de 1 en adelante; si no, se restaura el valor anterior.
        if (!Number.isInteger(cantidad) || cantidad < 1) {
            mostrarAviso("La cantidad debe ser un número entero mayor que 0");
            dibujarCarrito();
            return;
        }
        cambiarCantidad(campo.dataset.cantidad, cantidad);
    });

    if (btnVaciar) {
        btnVaciar.addEventListener("click", () => {
            if (window.confirm("¿Quieres vaciar el carrito?")) vaciarCarrito();
        });
    }
    if (btnCotizar) btnCotizar.addEventListener("click", cotizarPorWhatsApp);

    document.addEventListener("carrito:actualizado", dibujarCarrito);
    dibujarCarrito();
})();
