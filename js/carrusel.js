/* js/carrusel.js
   Dueño: Anthony Sabillón
   Carrusel de la página de inicio (adaptado del ejemplo visto en clase). */

class Carrusel {
    constructor(nodo, tiempoPorSlide = 4000) {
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
        this.indicadores = [];
        this.tiempo = tiempoPorSlide;
        this.temporizador = null;
        this.crearNavegacion();
        this.irA(0);
        this.activarAutoplay();
    }

    /* Mueve la cinta hasta el slide indicado (da la vuelta al llegar al final). */
    irA(indice) {
        if (this.total === 0) {
            return;
        }
        this.indice = (indice + this.total) % this.total;
        this.cinta.style.transform = "translateX(-" + (this.indice * 100) + "%)";
        this.actualizarIndicadores();
    }

    siguiente() {
        this.irA(this.indice + 1);
    }

    anterior() {
        this.irA(this.indice - 1);
    }

    /* Crea los botones anterior/siguiente y los indicadores de posición. */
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

        var contenedor = document.createElement("div");
        contenedor.className = "carrusel-indicadores";
        for (let i = 0; i < this.total; i++) {
            var punto = document.createElement("button");
            punto.type = "button";
            punto.className = "indicador";
            punto.setAttribute("aria-label", "Ir a la imagen " + (i + 1));
            punto.addEventListener("click", () => this.irA(i));
            this.indicadores.push(punto);
            contenedor.appendChild(punto);
        }

        this.carrusel.appendChild(btnAnterior);
        this.carrusel.appendChild(btnSiguiente);
        this.carrusel.appendChild(contenedor);
    }

        /* Pasa de slide automáticamente cada cierto tiempo. */
    iniciar() {
        if (this.total < 2) {
            return;
        }
        this.detener();
        this.temporizador = setInterval(() => this.siguiente(), this.tiempo);
    }

    detener() {
        clearInterval(this.temporizador);
        this.temporizador = null;
    }

        /* El autoplay se pausa con el mouse o el teclado encima.
       Quien prefiere menos movimiento no lo recibe. */
    activarAutoplay() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        this.iniciar();
        this.carrusel.addEventListener("mouseenter", () => this.detener());
        this.carrusel.addEventListener("mouseleave", () => this.iniciar());
        this.carrusel.addEventListener("focusin", () => this.detener());
        this.carrusel.addEventListener("focusout", () => this.iniciar());
    }

    actualizarIndicadores() {
        this.indicadores.forEach((punto, i) => {
            punto.classList.toggle("activo", i === this.indice);
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var nodo = document.querySelector(".carrusel");
    if (nodo) {
        new Carrusel(nodo);
    }
});
