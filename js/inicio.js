(function () {
    "use strict";

    const MAX_DESTACADOS = 6;

    function mostrarDestacados() {
        const contenedor = document.getElementById("lista-destacados");
        if (!contenedor) return;

        const destacados = productos.filter((p) => p.destacado === true).slice(0, MAX_DESTACADOS);

        if (destacados.length === 0) {
            contenedor.innerHTML = '<p class="texto-centro">Pronto tendremos piezas destacadas.</p>';
            return;
        }

        contenedor.innerHTML = destacados.map(crearTarjetaProducto).join("");
        activarBotonesAgregar(contenedor);
    }

    mostrarDestacados();
})();
