// Pinta el catálogo de películas dentro de <section id="catalogo">
// Requiere que js/peliculas.js se cargue antes (define PELICULAS)

(function () {
  const seccion = document.getElementById('catalogo');
  if (!seccion) return;

  seccion.classList.add('seccion', 'catalogo');

  // Si peliculas.js no cargó, lo registramos y mostramos un aviso en vez de romper la página.
  let peliculas = [];
  let errorCarga = false;
  if (typeof PELICULAS !== 'undefined' && Array.isArray(PELICULAS)) {
    peliculas = PELICULAS;
  } else {
    errorCarga = true;
    console.error('Catálogo: no se encontró PELICULAS. Revisa que js/peliculas.js exista y cargue antes que catalogo.js.');
  }

  // Estructura base
  const contenedor = document.createElement('div');
  contenedor.className = 'contenedor';

  const titulo = document.createElement('h2');
  titulo.textContent = 'Catálogo de drama';

  const buscador = document.createElement('div');
  buscador.className = 'catalogo__buscador';
  const etiqueta = document.createElement('label');
  etiqueta.htmlFor = 'catalogo-buscar';
  etiqueta.textContent = 'Buscar por título';
  const campo = document.createElement('input');
  campo.type = 'search';
  campo.id = 'catalogo-buscar';
  campo.placeholder = 'Ej. Roma';
  campo.autocomplete = 'off';
  buscador.append(etiqueta, campo);

  const estado = document.createElement('p');
  estado.className = 'catalogo__estado';
  estado.setAttribute('role', 'status'); // los lectores de pantalla anuncian los cambios

  const rejilla = document.createElement('div');
  rejilla.className = 'rejilla';
  rejilla.id = 'catalogo-rejilla';

  contenedor.append(titulo, buscador, estado, rejilla);
  seccion.replaceChildren(contenedor);

  // Utilidades
  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function crearPoster(pelicula) {
    const caja = document.createElement('div');
    caja.className = 'tarjeta__poster';

    if (!pelicula.poster) {
      caja.classList.add('tarjeta__poster--vacio');
      caja.textContent = pelicula.titulo;
      return caja;
    }

    const img = document.createElement('img');
    img.src = pelicula.poster;
    img.alt = 'Póster de ' + pelicula.titulo;
    img.loading = 'lazy';
    // Si la imagen no existe, mostramos un recuadro con el título
    img.addEventListener('error', function () {
      caja.classList.add('tarjeta__poster--vacio');
      caja.replaceChildren(document.createTextNode(pelicula.titulo));
    });
    caja.append(img);
    return caja;
  }

  function crearTarjeta(pelicula) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';

    const enlace = document.createElement('a');
    enlace.href = 'pages/detalle.html?id=' + encodeURIComponent(pelicula.id);

    const nombre = document.createElement('h3');
    nombre.className = 'tarjeta__titulo';
    nombre.textContent = pelicula.titulo;

    const meta = document.createElement('p');
    meta.className = 'tarjeta__meta';
    meta.textContent = pelicula.anio + ' · ' + pelicula.duracion + ' min';

    const director = document.createElement('p');
    director.className = 'tarjeta__meta';
    director.textContent = 'Dir. ' + pelicula.director;

    enlace.append(crearPoster(pelicula), nombre, meta, director);
    tarjeta.append(enlace);

    if (window.Favoritos) {
      tarjeta.append(window.Favoritos.crearBoton(pelicula.id));
    }

    return tarjeta;
  }

  function mostrar(lista, consulta) {
    rejilla.replaceChildren();

    if (lista.length === 0) {
      estado.classList.add('catalogo__estado--vacio');
      estado.textContent = consulta
        ? 'No se encontraron películas para «' + consulta + '».'
        : 'No hay películas disponibles por el momento.';
      return;
    }

    estado.classList.remove('catalogo__estado--vacio');
    estado.textContent = lista.length + (lista.length === 1 ? ' película' : ' películas');
    rejilla.append(...lista.map(crearTarjeta));
  }

  // Catálogo vacío o con error: sin buscador, solo el mensaje
  if (errorCarga || peliculas.length === 0) {
    buscador.hidden = true;
    mostrar([], '');
    if (errorCarga) {
      estado.textContent = 'No se pudo cargar el catálogo. Intenta de nuevo más tarde.';
    }
    return;
  }

  // Búsqueda en vivo por título (en español u original)
  campo.addEventListener('input', function () {
    const consulta = campo.value.trim();
    const q = normalizar(consulta);
    const resultado = peliculas.filter(function (p) {
      return normalizar(p.titulo).includes(q) || normalizar(p.tituloOriginal || '').includes(q);
    });
    mostrar(resultado, consulta);
  });

  mostrar(peliculas, '');
})();
