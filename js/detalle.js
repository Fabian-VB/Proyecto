// Ficha de detalle de una película. Lee "?id=" de la URL y busca los datos en PELICULAS.
// Requiere que js/peliculas.js se cargue antes (define PELICULAS).

(function () {
  const contenedor = document.getElementById('detalle-pelicula');
  const seccionSimilares = document.getElementById('similares-seccion');
  const rejillaSimilares = document.getElementById('similares-rejilla');
  if (!contenedor) return;

  const peliculas = (typeof PELICULAS !== 'undefined' && Array.isArray(PELICULAS)) ? PELICULAS : [];
  const idParam = new URLSearchParams(window.location.search).get('id');
  const pelicula = peliculas.find(function (p) { return String(p.id) === idParam; });

  function crearPoster(p) {
    const caja = document.createElement('div');
    caja.className = 'detalle__poster';

    if (!p.poster) {
      caja.classList.add('detalle__poster--vacio');
      caja.textContent = p.titulo;
      return caja;
    }

    const img = document.createElement('img');
    img.src = '../' + p.poster;
    img.alt = 'Póster de ' + p.titulo;
    img.addEventListener('error', function () {
      caja.classList.add('detalle__poster--vacio');
      caja.replaceChildren(document.createTextNode(p.titulo));
    });
    caja.append(img);
    return caja;
  }

  function crearTarjeta(p) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';

    const enlace = document.createElement('a');
    enlace.href = 'detalle.html?id=' + encodeURIComponent(p.id);

    const poster = document.createElement('div');
    poster.className = 'tarjeta__poster';
    if (p.poster) {
      const img = document.createElement('img');
      img.src = '../' + p.poster;
      img.alt = 'Póster de ' + p.titulo;
      img.loading = 'lazy';
      img.addEventListener('error', function () {
        poster.classList.add('tarjeta__poster--vacio');
        poster.replaceChildren(document.createTextNode(p.titulo));
      });
      poster.append(img);
    } else {
      poster.classList.add('tarjeta__poster--vacio');
      poster.textContent = p.titulo;
    }

    const nombre = document.createElement('h3');
    nombre.className = 'tarjeta__titulo';
    nombre.textContent = p.titulo;

    const meta = document.createElement('p');
    meta.className = 'tarjeta__meta';
    meta.textContent = p.anio + ' · ' + p.duracion + ' min';

    enlace.append(poster, nombre, meta);
    tarjeta.append(enlace);

    if (window.Favoritos) {
      tarjeta.append(window.Favoritos.crearBoton(p.id));
    }

    return tarjeta;
  }

  // Notas personales por película: se guardan solo en este navegador (localStorage),
  // no son comentarios públicos ni requieren cuenta.
  const CLAVE_NOTAS = 'codeflix-comentarios';

  function obtenerNotas(id) {
    let todas = {};
    try {
      todas = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}');
    } catch (e) {
      todas = {};
    }
    return Array.isArray(todas[id]) ? todas[id] : [];
  }

  function guardarNotas(id, lista) {
    let todas = {};
    try {
      todas = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}');
    } catch (e) {
      todas = {};
    }
    todas[id] = lista;
    localStorage.setItem(CLAVE_NOTAS, JSON.stringify(todas));
  }

  function crearSeccionNotas(p) {
    const seccion = document.createElement('div');
    seccion.className = 'detalle__notas';

    const titulo = document.createElement('h2');
    titulo.textContent = 'Tus notas';
    const ayuda = document.createElement('p');
    ayuda.className = 'detalle__notas-ayuda';
    ayuda.textContent = 'Se guardan solo en este navegador; nadie más las ve.';

    const form = document.createElement('form');
    form.className = 'detalle__notas-form';
    const textarea = document.createElement('textarea');
    textarea.rows = 3;
    textarea.placeholder = 'Escribe una nota sobre esta película…';
    textarea.setAttribute('aria-label', 'Escribe una nota sobre esta película');
    const botonGuardar = document.createElement('button');
    botonGuardar.type = 'submit';
    botonGuardar.className = 'boton';
    botonGuardar.textContent = 'Guardar nota';
    form.append(textarea, botonGuardar);

    const lista = document.createElement('ul');
    lista.className = 'detalle__notas-lista';

    function pintarLista() {
      lista.replaceChildren();
      const notas = obtenerNotas(p.id);
      if (!notas.length) {
        const vacio = document.createElement('li');
        vacio.className = 'detalle__notas-vacio';
        vacio.textContent = 'Aún no has escrito ninguna nota.';
        lista.append(vacio);
        return;
      }
      notas.forEach(function (nota, indice) {
        const item = document.createElement('li');
        item.className = 'detalle__nota';

        const texto = document.createElement('p');
        texto.textContent = nota.texto;

        const pie = document.createElement('div');
        pie.className = 'detalle__nota-pie';

        const fecha = document.createElement('span');
        fecha.textContent = new Date(nota.fecha).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });

        const borrar = document.createElement('button');
        borrar.type = 'button';
        borrar.className = 'detalle__nota-borrar';
        borrar.textContent = 'Borrar';
        borrar.addEventListener('click', function () {
          const actuales = obtenerNotas(p.id);
          actuales.splice(indice, 1);
          guardarNotas(p.id, actuales);
          pintarLista();
        });

        pie.append(fecha, borrar);
        item.append(texto, pie);
        lista.append(item);
      });
    }

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      const texto = textarea.value.trim();
      if (!texto) return;
      const notas = obtenerNotas(p.id);
      notas.push({ texto: texto, fecha: new Date().toISOString() });
      guardarNotas(p.id, notas);
      textarea.value = '';
      textarea.focus();
      pintarLista();
    });

    pintarLista();
    seccion.append(titulo, ayuda, form, lista);
    return seccion;
  }

  function mostrarNoEncontrada() {
    document.title = 'Película no encontrada | CodeFlix Drama';
    const h1 = document.createElement('h1');
    h1.textContent = 'Película no encontrada';
    const p = document.createElement('p');
    p.textContent = 'No encontramos la película que buscas. Puede que el enlace esté roto o ya no exista.';
    const volver = document.createElement('a');
    volver.className = 'boton';
    volver.href = '../index.html#catalogo';
    volver.textContent = 'Ver catálogo';
    contenedor.append(h1, p, volver);
  }

  function elegirSimilares(actual) {
    const mismoSubgenero = peliculas.filter(function (p) {
      return p.id !== actual.id && p.subgenero === actual.subgenero;
    });
    const otras = peliculas.filter(function (p) {
      return p.id !== actual.id && p.subgenero !== actual.subgenero;
    });
    return mismoSubgenero.concat(otras).slice(0, 6);
  }

  function mostrarPelicula(p) {
    document.title = p.titulo + ' | CodeFlix Drama';

    const grid = document.createElement('div');
    grid.className = 'detalle__grid';

    const info = document.createElement('div');
    info.className = 'detalle__info';

    const h1 = document.createElement('h1');
    h1.textContent = p.titulo;
    info.append(h1);

    if (p.tituloOriginal && p.tituloOriginal !== p.titulo) {
      const original = document.createElement('p');
      original.className = 'detalle__original';
      original.textContent = 'Título original: ' + p.tituloOriginal;
      info.append(original);
    }

    const meta = document.createElement('p');
    meta.className = 'detalle__meta';
    meta.textContent = p.anio + ' · ' + p.duracion + ' min · Dir. ' + p.director;
    info.append(meta);

    const acciones = document.createElement('div');
    acciones.className = 'detalle__acciones';

    if (window.Favoritos) {
      acciones.append(window.Favoritos.crearBoton(p.id, true));
    }

    if (typeof p.calificacion === 'number') {
      const calificacion = document.createElement('p');
      calificacion.className = 'detalle__calificacion';
      calificacion.textContent = 'Calificación: ' + p.calificacion.toFixed(1) + '/10';
      acciones.append(calificacion);
    }

    if (acciones.children.length) info.append(acciones);

    if (Array.isArray(p.reparto) && p.reparto.length) {
      const reparto = document.createElement('div');
      reparto.className = 'detalle__bloque';
      const h2 = document.createElement('h2');
      h2.textContent = 'Reparto';
      const texto = document.createElement('p');
      texto.textContent = p.reparto.join(', ');
      reparto.append(h2, texto);
      info.append(reparto);
    }

    const sinopsis = document.createElement('div');
    sinopsis.className = 'detalle__bloque';
    const h2Sinopsis = document.createElement('h2');
    h2Sinopsis.textContent = 'Sinopsis';
    const textoSinopsis = document.createElement('p');
    textoSinopsis.textContent = p.sinopsis;
    sinopsis.append(h2Sinopsis, textoSinopsis);
    info.append(sinopsis);

    if (p.trailerId) {
      const trailer = document.createElement('div');
      trailer.className = 'detalle__bloque';
      const h2Trailer = document.createElement('h2');
      h2Trailer.textContent = 'Tráiler';
      const envoltura = document.createElement('div');
      envoltura.className = 'detalle__trailer';
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(p.trailerId);
      iframe.title = 'Tráiler de ' + p.titulo;
      iframe.allowFullscreen = true;
      envoltura.append(iframe);
      trailer.append(h2Trailer, envoltura);
      info.append(trailer);
    }

    grid.append(crearPoster(p), info);
    contenedor.append(grid, crearSeccionNotas(p));

    if (seccionSimilares && rejillaSimilares) {
      const similares = elegirSimilares(p);
      if (similares.length) {
        rejillaSimilares.append(...similares.map(crearTarjeta));
        seccionSimilares.hidden = false;
      }
    }
  }

  if (!pelicula) {
    mostrarNoEncontrada();
  } else {
    mostrarPelicula(pelicula);
  }
})();
