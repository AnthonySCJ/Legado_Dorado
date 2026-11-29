
const contenedor = document.getElementById("lista-productos");
const totalResultados = document.getElementById("total-resultados");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroMaterial = document.getElementById("filtro-material");
const precioMin = document.getElementById("precio-min");
const precioMax = document.getElementById("precio-max");
const buscador = document.getElementById("buscador");
const orden = document.getElementById("orden");
const sinResultados = document.getElementById("sin-resultados");
const btnLimpiar = document.getElementById("btn-limpiar");

function mostrarProductos(lista) {
    contenedor.innerHTML = lista.map(producto => `
        <article class="tarjeta tarjeta-producto">

            <img src="${producto.imagen || 'img/placeholder.svg'}"
                alt="${producto.nombre}"
                loading="lazy"
                onerror="this.onerror=null; this.src='img/placeholder.svg';">

            <div class="tarjeta-contenido">

                <span class="producto-material">
                    ${producto.material}
                </span>

                <h3>${producto.nombre}</h3>

                <p class="producto-descripcion">
                    ${producto.descripcion}
                </p>

                <p class="producto-precio">
                    ${producto.precio.toLocaleString("es-HN", {
                        style: "currency",
                        currency: "HNL"
                    })}
                </p>

                <a href="producto.html?id=${producto.id}"
                   class="btn btn-outline">
                    Ver detalle
                </a>

                <button type="button"
                        class="btn btn-agregar"
                        data-id="${producto.id}">
                    Agregar al carrito
                </button>

            </div>

        </article>
    `).join("");

    totalResultados.textContent = lista.length === 1
        ? "1 producto encontrado"
        : `${lista.length} productos encontrados`;

    sinResultados.classList.toggle("oculto", lista.length !== 0);
}

function agregarProducto(id, boton) {
    if (typeof agregarAlCarrito !== "function") {
        alert("El carrito todavía no está disponible.");
        return;
    }

    try {
        agregarAlCarrito(id, 1);

        boton.textContent = "Agregado al carrito";
        boton.disabled = true;

        setTimeout(() => {
            boton.textContent = "Agregar al carrito";
            boton.disabled = false;
        }, 1200);

    } catch (error) {
        console.error(error);
        alert("No se pudo agregar el producto al carrito.");
    }
}

function normalizarTexto(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function ordenarProductos(lista) {
    switch (orden.value) {
        case "precio-asc":
            return lista.sort((a, b) => a.precio - b.precio);

        case "precio-desc":
            return lista.sort((a, b) => b.precio - a.precio);

        case "nombre":
            return lista.sort((a, b) =>
                a.nombre.localeCompare(b.nombre, "es")
            );

        case "nombre-desc":
            return lista.sort((a, b) =>
                b.nombre.localeCompare(a.nombre, "es")
            );

        default:
            return lista;
    }
}

function aplicarFiltros() {
    let resultado = [...productos];

    const categoria = filtroCategoria.value;
    const material = filtroMaterial.value;
    const busqueda = normalizarTexto(buscador.value);

    const minimo = precioMin.value === ""
        ? 0
        : Number(precioMin.value);

    const maximo = precioMax.value === ""
        ? Infinity
        : Number(precioMax.value);

    if (categoria !== "") {
        resultado = resultado.filter(producto =>
            producto.categoria === categoria
        );
    }

    if (material !== "") {
        resultado = resultado.filter(producto =>
            producto.material === material
        );
    }

    precioMin.setCustomValidity(
        minimo < 0 ? "El precio no puede ser negativo." : ""
    );

    precioMax.setCustomValidity(
        maximo < minimo
            ? "El precio máximo no puede ser menor al mínimo."
            : ""
    );

    if (!precioMin.checkValidity()) {
        precioMin.reportValidity();
        return;
    }

    if (!precioMax.checkValidity()) {
        precioMax.reportValidity();
        return;
    }

    resultado = resultado.filter(producto =>
        producto.precio >= minimo &&
        producto.precio <= maximo
    );

    if (busqueda !== "") {
        resultado = resultado.filter(producto =>
            normalizarTexto(producto.nombre).includes(busqueda)
        );
    }

    resultado = ordenarProductos(resultado);

    mostrarProductos(resultado);
}

function limpiarFiltros() {
    filtroCategoria.value = "";
    filtroMaterial.value = "";
    precioMin.value = "";
    precioMax.value = "";
    buscador.value = "";
    orden.value = "";

    precioMin.setCustomValidity("");
    precioMax.setCustomValidity("");

    aplicarFiltros();
}

contenedor.addEventListener("click", evento => {
    const boton = evento.target.closest(".btn-agregar");

    if (boton) {
        const id = Number(boton.dataset.id);
        agregarProducto(id, boton);
    }
});

filtroCategoria.addEventListener("change", aplicarFiltros);
filtroMaterial.addEventListener("change", aplicarFiltros);
precioMin.addEventListener("input", aplicarFiltros);
precioMax.addEventListener("input", aplicarFiltros);
buscador.addEventListener("input", aplicarFiltros);
orden.addEventListener("change", aplicarFiltros);
btnLimpiar.addEventListener("click", limpiarFiltros);

mostrarProductos(productos);
