# Plan de pruebas y calidad — CodeFlix Drama

Rol 4: Catálogo + Pruebas y calidad.
Cubre RNF-17 ("pruebas unitarias o documentadas de las funciones principales") y sirve como evidencia de que se cumplen los requisitos funcionales (RF) y no funcionales (RNF) de `docs/requisitos.docx`.

## 1. Cómo correr las pruebas

Solo se necesita [Node.js](https://nodejs.org/) 18 o más reciente; no hay que instalar dependencias.

```bash
# desde la raíz del proyecto
node --test        # o: npm test
```

Resultado esperado: `# pass 20` y `# fail 0`.

| Archivo | Qué prueba |
| :--- | :--- |
| `tests/utilidades.test.js` | Funciones puras de `js/utilidades.js` (búsqueda, ficha, similares, validación). |
| `tests/datos.test.js` | Los datos reales de `js/peliculas.js` (cantidad, campos, pósters, tráileres). |

### Decisión de diseño: por qué `js/peliculas.js` y no un `.json`

RF-07 pide que el catálogo se cargue "desde una fuente de datos (JSON o similar), no escrito directamente en el HTML". Los datos viven en `js/peliculas.js` como un arreglo `PELICULAS`, separado de la lógica (`js/catalogo.js`, `js/detalle.js`) y de la vista (HTML), lo que cumple RF-07 y RNF-13.
No se usa `fetch('peliculas.json')` porque los navegadores bloquean `fetch` cuando el sitio se abre con doble clic (`file://`), y RNF-10 pide que funcione solo con un navegador.

### Decisión de diseño: funciones puras separadas

La lógica que no toca la página (normalizar texto, buscar, elegir similares, validar datos) está en `js/utilidades.js`. Así se puede probar con Node sin abrir el navegador, y `catalogo.js` y `detalle.js` solo se encargan de pintar (RNF-11).

## 2. Pruebas unitarias (automáticas)

| ID | Función | Caso | Resultado esperado | Req. |
| :--- | :--- | :--- | :--- | :--- |
| PU-01 | `normalizar` | "PARÁSITOS", "Réquiem por un sueño", `null` | Minúsculas sin acentos; `null` → "" | US-10 |
| PU-02 | `buscarPorTitulo` | "parasitos" | Encuentra "Parásitos" | US-10, RF-13 |
| PU-03 | `buscarPorTitulo` | "pianist" | Encuentra por título original | RF-13 |
| PU-04 | `buscarPorTitulo` | "xyz123" | Lista vacía | RF-15 |
| PU-05 | `buscarPorTitulo` | "" y "   " | Catálogo completo (copia) | US-10 |
| PU-06 | `buscarPorId` | `3` y `"3"` | La misma película | RF-09 |
| PU-07 | `buscarPorId` | `"999"`, `null`, `""`, `"abc"` | `null` → "Película no encontrada" | US-07 |
| PU-08 | `elegirSimilares` | Película "Social" | Solo "Social", sin la actual | US-09 |
| PU-09 | `elegirSimilares` | máximo = 2 | 2 resultados | US-09 |
| PU-10 | `elegirSimilares` | Único "Biográfico" | Se completa hasta 3 con otras | US-09 |
| PU-11 | `validarPelicula` | Película incompleta / año 3000 / calificación 11 | Lista de errores | US-06 |
| PU-12 | `urlTrailer` | Sin tráiler / con tráiler | `null` / URL de YouTube | US-08 |

## 3. Pruebas de datos (automáticas)

| ID | Caso | Resultado esperado | Req. |
| :--- | :--- | :--- | :--- |
| PD-01 | Número de películas | Entre 12 y 20 (hay 20) | RF-08, US-04 |
| PD-02 | Género | Todas "Drama" | RF-05 |
| PD-03 | Campos | id, título, año, duración, director, reparto, sinopsis, calificación, póster y subgénero válidos | US-06, RF-10 |
| PD-04 | Ids | Sin repetidos | RF-09 |
| PD-05 | Pósters | Cada archivo existe en `assets/` | RF-06 |
| PD-06 | Peso de pósters | Menos de 300 KB cada uno (formato `.webp`) | RNF-07 |
| PD-07 | Similares | Cada película tiene de 3 a 6 | US-09 |
| PD-08 | Tráileres | Cada película tiene un id de YouTube válido | US-08, RF-12 |

## 4. Pruebas funcionales manuales

Ejecutar en Chrome abriendo `index.html`. Marcar el resultado y la fecha.

| ID | Req. | Pasos | Resultado esperado | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| PF-01 | RF-01, RF-04 | Abrir `index.html` | Logo, nombre "CodeFlix Drama", presentación del género y sello "Parte de CodeFlix" en header y footer | |
| PF-02 | RF-02 | Ver la portada | Secciones "Películas destacadas" y "Agregadas recientemente" con tarjetas | |
| PF-03 | RF-03, RNF-03 | Usar el menú | Inicio, Catálogo, Contacto, Favoritos y Acerca de; cualquier página en ≤ 3 clics | |
| PF-04 | RF-05 a RF-08 | Bajar al catálogo | 20 tarjetas con póster, título y año; sin errores en la consola (F12) | |
| PF-05 | RF-13, US-10 | Escribir "parasitos" en el buscador | Aparece "Parásitos" mientras se escribe | |
| PF-06 | RF-15 | Escribir "zzz" | Mensaje "No se encontraron películas para «zzz»." | |
| PF-07 | US-10 | Borrar el texto | Vuelven las 20 películas | |
| PF-08 | RF-09, RF-10 | Clic en una tarjeta | Ficha con título, póster, sinopsis, año, duración, director, reparto y calificación | |
| PF-09 | RF-11 | Clic en "← Volver al catálogo" | Regresa al catálogo de la portada | |
| PF-10 | RF-12, US-08 | Ver la ficha en celular y escritorio | El tráiler se reproduce y se adapta al ancho | |
| PF-11 | US-08 | Quitar el `trailerId` de una película y abrir su ficha | La sección del tráiler no aparece y la página no se rompe | |
| PF-12 | US-09 | Bajar al final de la ficha | De 3 a 6 películas similares, sin la actual; cada una abre su ficha | |
| PF-13 | US-07 | Abrir `pages/detalle.html?id=999` | Mensaje "Película no encontrada" y botón "Ver catálogo" | |
| PF-14 | US-06 | Renombrar temporalmente `js/peliculas.js` y abrir la portada | Mensaje "No se pudo cargar el catálogo…" en vez de página rota | |
| PF-15 | RF-14, RF-16 | Usar filtros y ordenamiento | *(pendiente: tarjeta "Implementar búsqueda y filtros")* | |
| PF-16 | RF-17 a RF-20 | Enviar el formulario vacío y luego lleno | Marca los campos obligatorios; al enviar muestra confirmación | |

## 5. Pruebas no funcionales y de calidad

| ID | Req. | Cómo se prueba | Criterio de aceptación | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| PNF-01 | RNF-01, US-03 | DevTools → modo dispositivo: 375 px (móvil), 768 px (tablet), 1280 px (escritorio) | Menú y tarjetas se reacomodan; sin scroll horizontal. Guardar capturas en `docs/pruebas/` | |
| PNF-02 | RNF-01 | Activar modo oscuro en un celular real | Se aplica en todas las páginas *(bug conocido en celular, en corrección)* | |
| PNF-03 | RNF-05 | Lighthouse → Accesibilidad | Puntaje ≥ 90; todas las imágenes con `alt` | |
| PNF-04 | RNF-06 | Lighthouse → Rendimiento (modo móvil) | "Largest Contentful Paint" < 3 s | |
| PNF-05 | RNF-07 | Prueba PD-06 | Pósters `.webp` < 300 KB | |
| PNF-06 | RNF-08 | Escribir en el buscador | Resultados al instante (< 1 s) | |
| PNF-07 | RNF-09 | Abrir el sitio en Chrome, Firefox, Edge y Safari (o Safari en iPhone) | Se ve y funciona igual | |
| PNF-08 | RNF-11 | [Validador W3C](https://validator.w3.org/) en cada HTML | 0 errores | |
| PNF-09 | RNF-12, RNF-13 | Revisar estructura | `css/`, `js/`, `assets/`, `pages/`, `docs/`, `tests/`; datos solo en `js/peliculas.js` | |
| PNF-10 | RNF-14 | Leer el README | Explica cómo abrir el sitio y cómo correr las pruebas | |
| PNF-11 | RNF-19 | Escribir `<script>alert(1)</script>` en el buscador y en las notas | Se muestra como texto, no se ejecuta (el código usa `textContent`) | |

## 6. Registro de ejecución

| Fecha | Quién | Pruebas automáticas | Manuales | Observaciones |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-05 | Rol 4 | 20/20 ✅ | — | Primera versión de las pruebas automáticas. |
