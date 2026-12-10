# Mis gastos (web app para iPhone)

Archivos (todos en la misma carpeta, sin subcarpetas):
- `index.html` – estructura y orden de carga.
- `styles.css` – estilos.
- `core.js` – estado, ajustes, utilidades de fecha/moneda, tema y colores.
- `data.js` – lectura y cálculo de datos (gastos, metas, límites, viajes).
- `charts.js` – gráficos (línea del mes, rosco, ahorro).
- `views.js` – pantallas (Este mes, Meses, Resumen, Viajes, Ahorro, Ajustes, tutorial).
- `modals.js` – paneles (añadir, editar, metas, objetivos…), avisos y deshacer.
- `lens.js` – barra de pestañas con la burbuja de cristal y su refracción.
- `gestures.js` – deslizar filas, interruptores.
- `events.js` – toques y clics.
- `main.js` – arranque.
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – funcionamiento sin conexión e instalación.

`python3 build.py` genera `gastos.html` (todo en un solo archivo, para publicarlo en Claude)
y actualiza la versión de los archivos en `index.html`. Los datos se guardan en el navegador (localStorage).
