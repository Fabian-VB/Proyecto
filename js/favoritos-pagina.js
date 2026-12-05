// Pinta la lista de películas favoritas (guardadas con js/favoritos.js) en pages/favoritos.html

(function () {
  const rejilla = document.getElementById('favoritos-rejilla');
  if (!rejilla || !window.Favoritos) return;

  const peliculas = (typeof PELICULAS !== 'undefined' && Array.isArray(PELICULAS)) ? PELICULAS : [];

  function crearPoster(p) {
    const caja = document.createElement('div');
    caja.className = 'tarjeta__poster';
    if (!p.poster) {
      caja.classList.add('tarjeta__poster--vacio');
      caja.textContent = p.titulo;
      return caja;
    }
    const img = document.createElement('img');
    img.src = '../' + p.poster;
    img.alt = 'Póster de ' + p.titulo;
    img.loading = 'lazy';
    img.addEventListener('error', function () {
      caja.classList.add('tarjeta__poster--vacio');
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

    const nombre = document.createElement('h3');
    nombre.className = 'tarjeta__titulo';
    nombre.textContent = p.titulo;

    const meta = document.createElement('p');
    meta.className = 'tarjeta__meta';
    meta.textContent = p.anio + ' · ' + p.duracion + ' min';

    enlace.append(crearPoster(p), nombre, meta);
    tarjeta.append(enlace);

    const boton = window.Favoritos.crearBoton(p.id);
    // Si se quita de favoritos aquí, la tarjeta desaparece de esta lista al instante.
    boton.addEventListener('click', function () {
      if (!window.Favoritos.es(p.id)) {
        tarjeta.remove();
        if (!rejilla.children.length) mostrarVacio();
      }
    });
    tarjeta.append(boton);

    return tarjeta;
  }

  function mostrarVacio() {
    const vacio = document.createElement('p');
    vacio.className = 'catalogo__estado--vacio';
    vacio.append(document.createTextNode('Aún no tienes películas favoritas. '));
    const enlace = document.createElement('a');
    enlace.href = '../index.html#catalogo';
    enlace.textContent = 'Explora el catálogo';
    vacio.append(enlace, document.createTextNode(' y toca el ♡ en la que te guste.'));
    rejilla.replaceWith(vacio);
  }

  const idsFavoritos = window.Favoritos.obtener();
  const favoritas = peliculas.filter(function (p) { return idsFavoritos.indexOf(p.id) !== -1; });

  if (!favoritas.length) {
    mostrarVacio();
  } else {
    rejilla.append(...favoritas.map(crearTarjeta));
  }
})();
