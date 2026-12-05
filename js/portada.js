// Llena y rota "Películas destacadas" (#destacadas) y "Agregadas recientemente" (#recientes).
// Requiere que js/peliculas.js se cargue antes (define PELICULAS).

(function () {
  const CANTIDAD = 4;        // tarjetas por sección
  const INTERVALO = 7000;    // milisegundos entre cambios
  const FADE = 850;          // ms que dura la salida escalonada (debe coincidir con el CSS)

  const datos = (typeof PELICULAS !== 'undefined' && Array.isArray(PELICULAS)) ? PELICULAS : [];
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // "Recientes" = las últimas 8 del arreglo; "destacadas" = el resto (así no se repiten entre secciones)
  const recientes = datos.slice(-8);
  let destacadas = datos.slice(0, -8);
  if (destacadas.length < CANTIDAD) destacadas = datos;

  const secciones = [
    { id: 'destacadas', pool: destacadas, retraso: 0 },
    { id: 'recientes', pool: recientes, retraso: INTERVALO / 2 } // desfasadas para que no cambien a la vez
  ];

  // --- Tarjetas ---
  function crearPoster(p) {
    const caja = document.createElement('div');
    caja.className = 'tarjeta__poster';
    if (!p.poster) {
      caja.classList.add('tarjeta__poster--vacio');
      caja.textContent = p.titulo;
      return caja;
    }
    const img = document.createElement('img');
    img.src = p.poster;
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
    enlace.href = 'pages/detalle.html?id=' + encodeURIComponent(p.id);

    const titulo = document.createElement('h3');
    titulo.className = 'tarjeta__titulo';
    titulo.textContent = p.titulo;

    const meta = document.createElement('p');
    meta.className = 'tarjeta__meta';
    meta.textContent = p.anio + ' · ' + p.duracion + ' min';

    enlace.append(crearPoster(p), titulo, meta);
    tarjeta.append(enlace);

    if (window.Favoritos) {
      tarjeta.append(window.Favoritos.crearBoton(p.id));
    }

    return tarjeta;
  }

  // --- Selección al azar, priorizando películas distintas a las que ya se ven ---
  function elegir(pool, actuales) {
    const mezcla = pool.slice();
    for (let i = mezcla.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mezcla[i], mezcla[j]] = [mezcla[j], mezcla[i]];
    }
    const nuevas = mezcla.filter(function (p) { return !actuales.includes(p.id); });
    const repetidas = mezcla.filter(function (p) { return actuales.includes(p.id); });
    return nuevas.concat(repetidas).slice(0, CANTIDAD);
  }

  function iniciar(seccion) {
    const rejilla = document.getElementById(seccion.id);
    if (!rejilla) return;

    // Sin películas: mensaje en lugar de tarjetas vacías
    if (seccion.pool.length === 0) {
      const aviso = document.createElement('p');
      aviso.className = 'catalogo__estado catalogo__estado--vacio';
      aviso.textContent = 'No hay películas disponibles por el momento.';
      rejilla.replaceWith(aviso);
      return;
    }

    let actuales = [];
    function pintar() {
      const elegidas = elegir(seccion.pool, actuales);
      actuales = elegidas.map(function (p) { return p.id; });
      rejilla.replaceChildren(...elegidas.map(crearTarjeta));
    }

    pintar(); // primera carga

    // Si el pool no alcanza para cambiar, o el usuario prefiere menos movimiento, no rotamos
    if (sinMovimiento || seccion.pool.length <= CANTIDAD) return;

    let pausado = false;
    ['mouseenter', 'focusin'].forEach(function (e) {
      rejilla.addEventListener(e, function () { pausado = true; });
    });
    ['mouseleave', 'focusout'].forEach(function (e) {
      rejilla.addEventListener(e, function () { pausado = false; });
    });

    function rotar() {
      if (pausado || document.hidden) return; // no cambiar mientras el usuario interactúa
      rejilla.classList.add('rejilla--saliendo');
      setTimeout(function () {
        pintar();
        rejilla.classList.remove('rejilla--saliendo');
      }, FADE);
    }

    setTimeout(function () {
      setInterval(rotar, INTERVALO);
    }, seccion.retraso);
  }

  secciones.forEach(iniciar);
})();