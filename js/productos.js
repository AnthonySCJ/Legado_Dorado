/*
    Legado Dorado - Catalogo de productos
    Responsable: Kevin

    Este arreglo almacena los productos disponibles
    en el catalogo de la joyeria.

    Estructura de cada producto:

    id: Identificador numerico unico.
    nombre: Nombre comercial del producto.
    categoria: anillos, collares, aretes o pulseras.
    material: oro, plata o acero.
    precio: Precio numerico en lempiras.
    imagen: Ruta de la imagen del producto.
    descripcion: Informacion sobre el producto.
    destacado: true o false para mostrarlo en inicio.

    Para agregar un producto nuevo se debe asignar
    un identificador unico y completar todos los campos.

    Este arreglo es utilizado por las paginas de inicio,
    catalogo, detalle de producto y carrito.

    Los precios e imagenes actuales son provisionales.
*/

const productos = [
    {
        id: 1,
        nombre: "Anillo solitario",
        categoria: "anillos",
        material: "oro",
        precio: 2500,
        imagen: "img/productos/anillo-1.svg",
        descripcion: "Anillo de oro con piedra central y diseño elegante.",
        destacado: true
    },
    {
        id: 2,
        nombre: "Collar corazón",
        categoria: "collares",
        material: "plata",
        precio: 1200,
        imagen: "img/productos/collar-1.svg",
        descripcion: "Collar de plata con dije en forma de corazón.",
        destacado: true
    },
    {
        id: 3,
        nombre: "Aretes clásicos",
        categoria: "aretes",
        material: "oro",
        precio: 1800,
        imagen: "img/productos/aretes-1.svg",
        descripcion: "Aretes de oro con acabado brillante.",
        destacado: true
    },
    {
        id: 4,
        nombre: "Pulsera elegante",
        categoria: "pulseras",
        material: "acero",
        precio: 650,
        imagen: "img/placeholder.svg",
        descripcion: "Pulsera de acero inoxidable para uso diario.",
        destacado: false
    },
    {
        id: 5,
        nombre: "Anillo infinito",
        categoria: "anillos",
        material: "plata",
        precio: 950,
        imagen: "img/productos/anillo-1.svg",
        descripcion: "Anillo de plata con diseño de infinito.",
        destacado: false
    },
    {
        id: 6,
        nombre: "Anillo de compromiso",
        categoria: "anillos",
        material: "oro",
        precio: 4800,
        imagen: "img/placeholder.svg",
        descripcion: "Anillo con piedra central y detalles delicados.",
        destacado: true
    },
    {
        id: 7,
        nombre: "Anillo minimalista",
        categoria: "anillos",
        material: "acero",
        precio: 450,
        imagen: "img/placeholder.svg",
        descripcion: "Anillo sencillo con acabado pulido.",
        destacado: false
    },
    {
        id: 8,
        nombre: "Anillo corona",
        categoria: "anillos",
        material: "plata",
        precio: 1350,
        imagen: "img/placeholder.svg",
        descripcion: "Anillo de plata con diseño de corona.",
        destacado: false
    },
    {
        id: 9,
        nombre: "Collar luna",
        categoria: "collares",
        material: "plata",
        precio: 1100,
        imagen: "img/placeholder.svg",
        descripcion: "Collar con dije en forma de luna.",
        destacado: false
    },
    {
        id: 10,
        nombre: "Collar cadena dorada",
        categoria: "collares",
        material: "oro",
        precio: 3500,
        imagen: "img/placeholder.svg",
        descripcion: "Cadena de oro con diseño tradicional.",
        destacado: true
    },
    {
        id: 11,
        nombre: "Collar estrella",
        categoria: "collares",
        material: "acero",
        precio: 750,
        imagen: "img/placeholder.svg",
        descripcion: "Collar de acero con dije de estrella.",
        destacado: false
    },
    {
        id: 12,
        nombre: "Collar mariposa",
        categoria: "collares",
        material: "plata",
        precio: 1450,
        imagen: "img/placeholder.svg",
        descripcion: "Collar delicado con dije de mariposa.",
        destacado: false
    },
    {
        id: 13,
        nombre: "Aretes de argolla",
        categoria: "aretes",
        material: "oro",
        precio: 2200,
        imagen: "img/placeholder.svg",
        descripcion: "Argollas de oro con acabado brillante.",
        destacado: true
    },
    {
        id: 14,
        nombre: "Aretes de perla",
        categoria: "aretes",
        material: "plata",
        precio: 1250,
        imagen: "img/placeholder.svg",
        descripcion: "Aretes de plata con detalle de perla.",
        destacado: false
    },
    {
        id: 15,
        nombre: "Aretes de estrella",
        categoria: "aretes",
        material: "acero",
        precio: 550,
        imagen: "img/placeholder.svg",
        descripcion: "Aretes pequeños con diseño de estrella.",
        destacado: false
    },
    {
        id: 16,
        nombre: "Aretes florales",
        categoria: "aretes",
        material: "plata",
        precio: 980,
        imagen: "img/placeholder.svg",
        descripcion: "Aretes con diseño inspirado en flores.",
        destacado: false
    },
    {
        id: 17,
        nombre: "Pulsera de corazón",
        categoria: "pulseras",
        material: "plata",
        precio: 1500,
        imagen: "img/placeholder.svg",
        descripcion: "Pulsera de plata con dije de corazón.",
        destacado: false
    },
    {
        id: 18,
        nombre: "Pulsera tejido dorado",
        categoria: "pulseras",
        material: "oro",
        precio: 4200,
        imagen: "img/placeholder.svg",
        descripcion: "Pulsera de oro con diseño entrelazado.",
        destacado: true
    },
    {
        id: 19,
        nombre: "Pulsera minimalista",
        categoria: "pulseras",
        material: "acero",
        precio: 580,
        imagen: "img/placeholder.svg",
        descripcion: "Pulsera de acero con estilo moderno.",
        destacado: false
    },
    {
        id: 20,
        nombre: "Pulsera infinito",
        categoria: "pulseras",
        material: "plata",
        precio: 1300,
        imagen: "img/placeholder.svg",
        descripcion: "Pulsera de plata con símbolo de infinito.",
        destacado: false
    }
];