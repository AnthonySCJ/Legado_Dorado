
const contenedor = document.getElementById("lista-productos");
const totalResultados = document.getElementById("total-resultados");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroMaterial = document.getElementById("filtro-material");
const precioMin = document.getElementById("precio-min");
const precioMax = document.getElementById("precio-max");
const buscador = document.getElementById("buscador");

function mostrarProductos(lista) {
    contenedor.innerHTML = lista.map(producto => `
        <article class="tarjeta tarjeta-producto">

            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 loading="lazy">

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

            </div>

        </article>
    `).join("");

    totalResultados.textContent = `${lista.length} productos encontrados`;
}

function normalizarTexto(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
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

    mostrarProductos(resultado);
}

filtroCategoria.addEventListener("change", aplicarFiltros);
filtroMaterial.addEventListener("change", aplicarFiltros);
precioMin.addEventListener("input", aplicarFiltros);
precioMax.addEventListener("input", aplicarFiltros);
buscador.addEventListener("input", aplicarFiltros);

mostrarProductos(productos);

