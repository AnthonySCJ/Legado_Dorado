(function () {
    "use strict";

    const contenedor = document.getElementById("lista-productos");
    const totalResultados = document.getElementById("total-resultados");
    const filtroCategoria = document.getElementById("filtro-categoria");
    const filtroMaterial = document.getElementById("filtro-material");
    const precioMin = document.getElementById("precio-min");
    const precioMax = document.getElementById("precio-max");
    const errorPrecio = document.getElementById("error-precio");
    const buscador = document.getElementById("buscador");
    const orden = document.getElementById("orden");
    const sinResultados = document.getElementById("sin-resultados");
    const btnLimpiar = document.getElementById("btn-limpiar");

    if (!contenedor) return;


    function mostrarProductos(lista) {
        contenedor.innerHTML = lista.map(crearTarjetaProducto).join("");

        totalResultados.textContent = lista.length === 1
            ? "1 producto encontrado"
            : `${lista.length} productos encontrados`;

        sinResultados.classList.toggle("oculto", lista.length !== 0);
    }


    function mostrarErrorPrecio(mensaje) {
        errorPrecio.textContent = mensaje;
        errorPrecio.classList.toggle("oculto", mensaje === "");
        [precioMin, precioMax].forEach((campo) => {
            campo.setAttribute("aria-invalid", String(mensaje !== ""));
        });
    }

    function leerRangoPrecio() {
        const minimo = precioMin.value === "" ? 0 : Number(precioMin.value);
        const maximo = precioMax.value === "" ? Infinity : Number(precioMax.value);

        let mensaje = "";
        if (Number.isNaN(minimo) || Number.isNaN(maximo)) {
            mensaje = "Escribe solo números en el rango de precio.";
        } else if (minimo < 0 || maximo < 0) {
            mensaje = "El precio no puede ser negativo.";
        } else if (maximo < minimo) {
            mensaje = "El precio máximo no puede ser menor al mínimo.";
        }

        mostrarErrorPrecio(mensaje);
        return mensaje ? null : { minimo, maximo };
    }


    function ordenarProductos(lista) {
        const copia = [...lista];
        switch (orden.value) {
            case "precio-asc":
                return copia.sort((a, b) => a.precio - b.precio);
            case "precio-desc":
                return copia.sort((a, b) => b.precio - a.precio);
            case "nombre":
                return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
            case "nombre-desc":
                return copia.sort((a, b) => b.nombre.localeCompare(a.nombre, "es"));
            default:
                return copia;
        }
    }

    function aplicarFiltros() {
        const rango = leerRangoPrecio();
        if (!rango) return; 

        const categoria = filtroCategoria.value;
        const material = filtroMaterial.value;
        const busqueda = normalizarTexto(buscador.value).trim();

        const resultado = productos.filter((p) =>
            (categoria === "" || p.categoria === categoria) &&
            (material === "" || p.material === material) &&
            p.precio >= rango.minimo &&
            p.precio <= rango.maximo &&
            (busqueda === "" || normalizarTexto(`${p.nombre} ${p.categoria} ${p.material} ${p.descripcion}`).includes(busqueda))
        );

        mostrarProductos(ordenarProductos(resultado));
    }

    function limpiarFiltros() {
        [filtroCategoria, filtroMaterial, precioMin, precioMax, buscador, orden].forEach((campo) => {
            campo.value = "";
        });
        aplicarFiltros();
    }

    activarBotonesAgregar(contenedor);

    [filtroCategoria, filtroMaterial, orden].forEach((campo) => campo.addEventListener("change", aplicarFiltros));
    [precioMin, precioMax, buscador].forEach((campo) => campo.addEventListener("input", aplicarFiltros));
    btnLimpiar.addEventListener("click", limpiarFiltros);


    const categoriaURL = obtenerParametroURL("categoria");
    if (categoriaURL) {
        filtroCategoria.value = categoriaURL;
        if (filtroCategoria.value !== categoriaURL) filtroCategoria.value = ""; // valor desconocido: se ignora
    }

    aplicarFiltros();
})();
