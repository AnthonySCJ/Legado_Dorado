(function () {
    "use strict";

    const CANTIDAD_MAX = 99;
    const MAX_RELACIONADOS = 3;

    const seccionDetalle = document.getElementById("detalle-producto");
    const seccionNoEncontrado = document.getElementById("producto-no-encontrado");
    const seccionRelacionados = document.getElementById("relacionados");

    if (!seccionDetalle || !seccionNoEncontrado) return;

    const producto = buscarProductoPorId(obtenerParametroURL("id"));

    if (!producto) {
        // Producto inexistente: se oculta el detalle y se muestra el aviso
        seccionDetalle.classList.add("oculto");
        seccionNoEncontrado.classList.remove("oculto");
        if (seccionRelacionados) seccionRelacionados.classList.add("oculto");
        document.title = "Producto no encontrado | " + CONFIG.nombreTienda;
        return;
    }

    /* ---------- Datos del producto y metadatos de la página ---------- */
    document.title = producto.nombre + " | " + CONFIG.nombreTienda;
    const metaDescripcion = document.querySelector('meta[name="description"]');
    if (metaDescripcion) metaDescripcion.setAttribute("content", producto.descripcion);

    document.getElementById("producto-categoria").textContent =
        capitalizar(producto.categoria) + " · " + capitalizar(producto.material);
    document.getElementById("producto-nombre").textContent = producto.nombre;
    document.getElementById("producto-precio").textContent = formatoPrecio(producto.precio);
    document.getElementById("producto-descripcion").textContent = producto.descripcion;

    /* ---------- Galería ---------- */
    const imagenPrincipal = document.getElementById("imagen-principal");
    const contenedorMiniaturas = document.getElementById("miniaturas");
    const imagenes = Array.isArray(producto.imagenes) && producto.imagenes.length
        ? producto.imagenes
        : [producto.imagen];

    function mostrarImagen(indice) {
        imagenPrincipal.src = imagenes[indice];
        imagenPrincipal.alt = imagenes.length > 1
            ? `${producto.nombre}, vista ${indice + 1} de ${imagenes.length}`
            : producto.nombre;

        contenedorMiniaturas.querySelectorAll("button").forEach((boton, i) => {
            boton.setAttribute("aria-pressed", String(i === indice));
        });
    }

    if (imagenes.length > 1) {
        contenedorMiniaturas.innerHTML = imagenes.map((ruta, i) => `
            <button type="button" class="miniatura" data-indice="${i}" aria-label="Ver imagen ${i + 1} de ${imagenes.length}">
                <img src="${ruta}" alt="" loading="lazy">
            </button>`).join("");

        contenedorMiniaturas.addEventListener("click", (e) => {
            const boton = e.target.closest("[data-indice]");
            if (boton) mostrarImagen(Number(boton.dataset.indice));
        });
    } else {
        contenedorMiniaturas.classList.add("oculto");
    }
    mostrarImagen(0);

    /* ---------- Cantidad y botón de agregar ---------- */
    const campoCantidad = document.getElementById("cantidad");
    const btnMenos = document.getElementById("btn-menos");
    const btnMas = document.getElementById("btn-mas");
    const btnAgregar = document.getElementById("btn-agregar");

    /* Devuelve una cantidad válida (entero entre 1 y el máximo); si no, 1. */
    function leerCantidad() {
        const valor = Math.floor(Number(campoCantidad.value));
        if (!Number.isFinite(valor) || valor < 1) return 1;
        return Math.min(valor, CANTIDAD_MAX);
    }

    campoCantidad.max = CANTIDAD_MAX;
    campoCantidad.addEventListener("change", () => { campoCantidad.value = leerCantidad(); });
    btnMenos.addEventListener("click", () => { campoCantidad.value = Math.max(leerCantidad() - 1, 1); });
    btnMas.addEventListener("click", () => { campoCantidad.value = Math.min(leerCantidad() + 1, CANTIDAD_MAX); });

    btnAgregar.addEventListener("click", () => {
        const cantidad = leerCantidad();
        campoCantidad.value = cantidad;

        const agregado = agregarAlCarrito(producto.id, cantidad);
        mostrarAviso(agregado
            ? `${cantidad} x ${producto.nombre} se agregó al carrito`
            : "No se pudo agregar el producto al carrito");
    });

    /* ---------- Productos relacionados ---------- */
    const listaRelacionados = document.getElementById("lista-relacionados");

    if (listaRelacionados) {
        // Primero los de la misma categoría; si faltan, se completa con otros.
        const otros = productos.filter((p) => p.id !== producto.id);
        const mismaCategoria = otros.filter((p) => p.categoria === producto.categoria);
        const resto = otros.filter((p) => p.categoria !== producto.categoria);
        const relacionados = [...mismaCategoria, ...resto].slice(0, MAX_RELACIONADOS);

        if (relacionados.length === 0) {
            seccionRelacionados.classList.add("oculto");
        } else {
            listaRelacionados.innerHTML = relacionados.map(crearTarjetaProducto).join("");
            activarBotonesAgregar(listaRelacionados);
        }
    }
})();
