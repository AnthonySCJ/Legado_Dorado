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
}

document.addEventListener("DOMContentLoaded", function () {
    var nodo = document.querySelector(".carrusel");
    if (nodo) {
        new Carrusel(nodo);
    }
});

