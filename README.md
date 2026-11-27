# Joyería [Legado Dorado] — Sitio web

Proyecto grupal de **Desarrollo de Portales Web** (UNICAH). Sitio web para la joyería de la tía de Anthony: catálogo de productos, detalle, carrito de cotización por WhatsApp, nosotros y contacto.

Tecnologías: **HTML, CSS y JavaScript** (sin frameworks). Editor: Visual Studio Code. Control de versiones: Git y GitHub.

---

## 1. Equipo y responsabilidades

Cada integrante es dueño de sus archivos. **No edites archivos de otro sin avisarle antes** (así evitamos conflictos de Git).

| Integrante | Bloque | Rama | Archivos |
|---|---|---|---|
| Anthony Ramírez (Coordinador) | Base, integración y pruebas | `feature/base-proyecto` | `README.md`, `.gitignore`, `css/base.css`, `css/grid.css`, `js/utils.js` |
| Anthony Sabellón | Página de Inicio | `feature/inicio` | `index.html`, `css/inicio.css`, `js/inicio.js`, `js/carrusel.js` |
| Ernesto | Componentes (navbar, footer, extras) | `feature/componentes` | `css/componentes.css`, `js/componentes.js`, `js/navbar.js` |
| Kevin | Catálogo y datos de productos | `feature/catalogo` | `catalogo.html`, `css/catalogo.css`, `js/productos.js`, `js/catalogo.js` |
| Raúl | Detalle de producto y carrito | `feature/carrito` | `producto.html`, `carrito.html`, `css/producto.css`, `css/carrito.css`, `js/producto.js`, `js/carrito.js`, `js/carrito-pagina.js` |
| Jhoel | Nosotros y contacto | `feature/nosotros-contacto` | `nosotros.html`, `contacto.html`, `css/nosotros.css`, `css/contacto.css`, `js/contacto.js` |

Cada archivo empieza con un comentario que dice **quién es el dueño** y tiene marcas `TODO` con lo que falta hacer. Búscalas con `Ctrl + Shift + F` y escribe `TODO`.

---

## 2. Cómo empezar

```bash
git clone URL-DEL-REPOSITORIO
cd joyeria
git checkout develop
git checkout -b feature/tu-rama        # el nombre está en la tabla de arriba
```

Para ver el sitio: instala la extensión **Live Server** en VS Code, haz clic derecho sobre `index.html` y elige **Open with Live Server**. La página se recarga sola al guardar.

---

## 3. Estructura del proyecto

```
joyeria/
├── index.html · catalogo.html · producto.html · carrito.html
├── nosotros.html · contacto.html
├── css/
│   ├── base.css          Estilos globales, botones, tarjeta de producto  (Anthony R.)
│   ├── grid.css          Sistema de 12 columnas visto en clase           (Anthony R.)
│   ├── componentes.css   Navbar y footer
│   └── inicio.css · catalogo.css · producto.css · carrito.css · nosotros.css · contacto.css
├── js/
│   ├── utils.js          Funciones y datos compartidos                    (Anthony R.)
│   ├── productos.js      Lista de productos
│   ├── carrito.js        Funciones del carrito (localStorage)
│   ├── navbar.js · componentes.js
│   └── inicio.js · carrusel.js · catalogo.js · producto.js · carrito-pagina.js · contacto.js
└── img/ (hero/, productos/, iconos/)
```

---

## 4. Plantilla de cada página

Todas las páginas ya vienen con esta estructura. **El orden de los scripts importa**: primero los compartidos, al final el de tu página.

```html
<head>
    <link rel="stylesheet" href="css/base.css" />
    <link rel="stylesheet" href="css/grid.css" />
    <link rel="stylesheet" href="css/componentes.css" />
    <link rel="stylesheet" href="css/tu-pagina.css" />
</head>
<body data-pagina="inicio">
    <div id="navbar"></div>
    <main> ... contenido de tu página ... </main>
    <div id="footer"></div>

    <script src="js/utils.js"></script>
    <script src="js/productos.js"></script>
    <script src="js/carrito.js"></script>
    <script src="js/navbar.js"></script>
    <script src="js/componentes.js"></script>
    <script src="js/tu-script.js"></script>
</body>
```

---

## 5. Contrato de datos (no cambiar sin avisar)

**Producto** (`js/productos.js`):

```js
{
    id: 1,                          // número único
    nombre: "Anillo Sol",
    categoria: "anillos",           // anillos | collares | aretes | pulseras
    material: "oro",                // oro | plata | acero
    precio: 2500,                   // número, sin símbolo
    imagen: "img/productos/anillo-1.svg",
    imagenes: ["img/productos/anillo-1.svg"],   // opcional, para la galería
    descripcion: "Texto del producto.",
    destacado: true                 // true = sale en el Inicio
}
```

**Carrito** (`js/carrito.js`), guardado en `localStorage` con la clave `"carrito"`:

```js
[ { id: 1, cantidad: 2 }, { id: 3, cantidad: 1 } ]
```

Funciones del carrito: `agregarAlCarrito(id, cantidad)`, `quitarDelCarrito(id)`, `obtenerCarrito()`, `totalArticulos()`, `totalPrecio()`. Cada vez que el carrito cambia se dispara el evento `carrito:actualizado` (el navbar lo escucha).

---

## 6. Funciones compartidas (`js/utils.js`)

| Función | Para qué sirve |
|---|---|
| `CONFIG` | Nombre de la tienda, WhatsApp, teléfono, horario, moneda. Se cambia en un solo lugar. |
| `formatoPrecio(2500)` | Devuelve `"L 2,500.00"` |
| `normalizarTexto(t)` | Quita tildes y mayúsculas (para el buscador) |
| `capitalizar(t)` | `"anillos"` → `"Anillos"` |
| `obtenerParametroURL("id")` | Lee un dato de la dirección (`producto.html?id=3`) |
| `buscarProductoPorId(id)` | Devuelve el producto o `null` |
| `crearEnlaceWhatsApp(mensaje)` | Enlace que abre WhatsApp con el mensaje escrito |
| `crearTarjetaProducto(p)` | HTML de una tarjeta de producto (igual en todas las páginas) |
| `activarBotonesAgregar(contenedor)` | Hace funcionar los botones "Agregar al carrito" de ese contenedor |
| `mostrarAviso("texto")` | Mensaje flotante de 2.5 segundos |

---

## 7. Estilos compartidos (`css/base.css`)

- **Colores y fuentes** como variables: `var(--color-texto)`, `var(--color-oro)`, `var(--fuente-titulos)`... No escribas colores sueltos.
- **Botones:** `.btn`, `.btn-primary`, `.btn-outline`, `.btn-sm`, `.btn-block`.
- **Layout:** `.container`, `.seccion`, `.seccion-cabecera`, `.fondo-claro`.
- **Textos:** `.eyebrow` (texto pequeño con línea), `.resaltado` (subrayado de marcador).
- **Tarjeta de producto:** `.grid-productos` y `.tarjeta-producto` (ya diseñadas).
- **Formularios:** `.campo` con `label` + `input`; errores con `.campo.error` y `.mensaje-error`.
- **Utilidades:** `.oculto`, `.texto-centro`, `.sr-only`.
- **Breakpoints** (los mismos de clase): 768px tablet, 1025px escritorio, 1328px pantalla ancha. Se trabaja **móvil primero**.

Diseño de referencia: fondo beige, texto marrón oscuro, títulos en serif (Cormorant Garamond), detalles dorados, esquinas casi rectas.

---

## 8. Flujo de trabajo en Git

- `main`: versión final. Solo el Coordinador hace merge aquí.
- `develop`: donde se junta todo el trabajo ya revisado.
- `feature/...`: tu rama personal.

Un día de trabajo normal:

```bash
git checkout develop && git pull          # traer lo último
git checkout feature/tu-rama
git merge develop                         # actualizar tu rama
# ... haces un cambio pequeño y lo pruebas en el navegador ...
git add archivo.html
git commit -m "feat: sección hero con imagen"
git push origin feature/tu-rama
```

Cuando una parte esté lista, abre un **Pull Request** hacia `develop` y pide revisión a tu compañero:

| Quien hace el PR | Quien lo revisa |
|---|---|
| Anthony Sabellón | Ernesto |
| Ernesto | Anthony Sabellón |
| Kevin | Raúl |
| Raúl | Kevin |
| Jhoel | Anthony Ramírez |
| Anthony Ramírez | Jhoel |

### Convención de commits

Formato: `tipo: descripción corta en minúscula`

`feat` (algo nuevo) · `style` (CSS) · `fix` (corregir error) · `docs` (README, comentarios) · `refactor` · `chore` (configuración) · `test` (pruebas manuales)

Un commit = un cambio concreto. Evita mensajes como "cambios" o "avance".

---

## 9. Reglas del equipo

- Nada de commits directos a `main` ni a `develop`; todo entra por Pull Request.
- Haz `pull` antes de empezar y `push` al terminar cada bloque pequeño.
- Cada quien edita solo sus archivos. Si necesitas tocar uno ajeno, avisa en el grupo.
- Nombres de archivos en minúsculas, sin espacios ni tildes.
- Imágenes optimizadas (menos de 300 KB) y todas con atributo `alt`.
- Usa las variables de `base.css`; no inventes colores.
- Comenta el código donde no sea obvio.

### Antes de abrir un Pull Request

- [ ] La página abre sin errores en la consola (F12, pestaña Console)
- [ ] Se ve bien en celular, tablet y escritorio
- [ ] Usa `base.css` y los componentes compartidos
- [ ] Imágenes con `alt` y enlaces funcionando
- [ ] Commits con mensajes claros siguiendo la convención
