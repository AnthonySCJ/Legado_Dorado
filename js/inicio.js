/* js/inicio.js
   Dueño: Anthony Sabellón
   Lógica de la página de inicio. */

/* Devuelve los productos marcados como destacados.
   Si se pasa un límite, devuelve solo esa cantidad. */
function obtenerDestacados(limite) {
    var destacados = productos.filter(function (p) {
        return p.destacado === true;
    });
    return typeof limite === "number" ? destacados.slice(0, limite) : destacados;
}

