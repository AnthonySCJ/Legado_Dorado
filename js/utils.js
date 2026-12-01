const CONFIG = {
    nombreTienda: "Legado Dorado",
    subtitulo: "Joyería artesanal · Honduras", 
    whatsapp: "50400000000",                   
    correo: "contacto@ejemplo.com",            
    telefono: "+504 0000-0000",                
    direccion: "[Dirección de la joyería]",    
    horario: "Lunes a viernes, 9:00 a.m. a 6:00 p.m. · Sábados, 9:00 a.m. a 1:00 p.m.",
    moneda: "L"                                
};


function formatoPrecio(valor) {
    const numero = Number(valor) || 0;
    return CONFIG.moneda + " " + numero.toLocaleString("es-HN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function normalizarTexto(texto) {
    return String(texto)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function capitalizar(texto) {
    const t = String(texto);
    return t.charAt(0).toUpperCase() + t.slice(1);
}


function obtenerParametroURL(nombre) {
    return new URLSearchParams(window.location.search).get(nombre);
}

function buscarProductoPorId(id) {
    if (typeof productos === "undefined") return null;
    return productos.find((p) => p.id === Number(id)) || null;
}


function crearEnlaceWhatsApp(mensaje) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensaje);
}


function crearTarjetaProducto(p) {
    return `
    <article class="tarjeta-producto" data-id="${p.id}">
        <a class="tarjeta-imagen" href="producto.html?id=${p.id}">
            <img src="${p.imagen}" alt="${p.nombre}, joya de ${p.material}" loading="lazy">
        </a>
        <div class="tarjeta-cuerpo">
            <p class="tarjeta-categoria">${capitalizar(p.categoria)} · ${capitalizar(p.material)}</p>
            <h3 class="tarjeta-nombre"><a href="producto.html?id=${p.id}">${p.nombre}</a></h3>
            <p class="tarjeta-precio">${formatoPrecio(p.precio)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-agregar="${p.id}">Agregar al carrito</button>
        </div>
    </article>`;
}


function activarBotonesAgregar(contenedor) {
    if (!contenedor) return;
    contenedor.addEventListener("click", (e) => {
        const boton = e.target.closest("[data-agregar]");
        if (!boton) return;
        const id = Number(boton.dataset.agregar);
        if (typeof agregarAlCarrito !== "function") {
            mostrarAviso("El carrito aún no está listo");
            return;
        }
        const agregado = agregarAlCarrito(id, 1);
        const p = buscarProductoPorId(id);
        mostrarAviso(agregado
            ? (p ? p.nombre + " se agregó al carrito" : "Producto agregado al carrito")
            : "No se pudo agregar el producto al carrito");
    });
}


document.addEventListener("error", (e) => {
    const img = e.target;
    if (!img || img.tagName !== "IMG" || img.dataset.respaldo) return;
    img.dataset.respaldo = "1"; 
    img.src = "img/placeholder.svg";
}, true);


function mostrarAviso(texto) {
    let aviso = document.getElementById("aviso-global");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.id = "aviso-global";
        aviso.className = "aviso";
        aviso.setAttribute("role", "status");
        document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.classList.add("visible");
    clearTimeout(aviso._temporizador);
    aviso._temporizador = setTimeout(() => aviso.classList.remove("visible"), 2500);
}
