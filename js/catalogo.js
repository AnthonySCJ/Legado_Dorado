
const contenedor = document.getElementById("lista-productos");
const totalResultados = document.getElementById("total-resultados");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroMaterial = document.getElementById("filtro-material");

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

function aplicarFiltros() {
    let resultado = [...productos];

    const categoria = filtroCategoria.value;
    const material = filtroMaterial.value;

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

    mostrarProductos(resultado);
}

filtroCategoria.addEventListener("change", aplicarFiltros);
filtroMaterial.addEventListener("change", aplicarFiltros);

mostrarProductos(productos);


