/* js/carrusel.js
   Dueño: Anthony Sabillón
   Carrusel de la página de inicio (adaptado del ejemplo visto en clase). */

class Carrusel {
    constructor(nodo) {
        if (!nodo) {
            throw new Error("El nodo del carrusel no es válido");
        }
        this.carrusel = nodo;
        this.cinta = nodo.querySelector(".cinta");
        if (!this.cinta) {
            throw new Error("El carrusel no tiene una cinta");
        }
        this.slides = Array.from(this.cinta.querySelectorAll(".slide"));
        this.total = this.slides.length;
        this.indice = 0;
        this.crearNavegacion();
    }

    /* Mueve la cinta hasta el slide indicado (da la vuelta al llegar al final). */
    irA(indice) {
        if (this.total === 0) {
            return;
        }
        this.indice = (indice + this.total) % this.total;
        this.cinta.style.transform = "translateX(-" + (this.indice * 100) + "%)";
    }

    siguiente() {
        this.irA(this.indice + 1);
    }

    anterior() {
        this.irA(this.indice - 1);
    }

    /* Crea los botones anterior y siguiente. */
    crearNavegacion() {
        var btnAnterior = document.createElement("button");
        btnAnterior.type = "button";
        btnAnterior.className = "carrusel-btn carrusel-btn-anterior";
        btnAnterior.setAttribute("aria-label", "Imagen anterior");
        btnAnterior.textContent = "\u2039";
        btnAnterior.addEventListener("click", () => this.anterior());

        var btnSiguiente = document.createElement("button");
        btnSiguiente.type = "button";
        btnSiguiente.className = "carrusel-btn carrusel-btn-siguiente";
        btnSiguiente.setAttribute("aria-label", "Imagen siguiente");
        btnSiguiente.textContent = "\u203A";
        btnSiguiente.addEventListener("click", () => this.siguiente());

        this.carrusel.appendChild(btnAnterior);
        this.carrusel.appendChild(btnSiguiente);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var nodo = document.querySelector(".carrusel");
    if (nodo) {
        new Carrusel(nodo);
    }
});

