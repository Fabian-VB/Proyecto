// Funciones puras del catálogo y la ficha de detalle (no tocan el DOM).
// Están separadas para poder probarlas con Node: ver tests/ y "node --test".
// En el navegador quedan disponibles como window.CodeFlixUtil;
// en Node se importan con require('../js/utilidades.js').

(function (global) {
  // Campos que toda película debe tener (US-06).
  const CAMPOS_OBLIGATORIOS = [
    'id', 'titulo', 'anio', 'duracion', 'director',
    'reparto', 'sinopsis', 'calificacion', 'poster', 'subgenero'
  ];

  // Minúsculas y sin acentos, para que "parasitos" encuentre "Parásitos" (US-10).
  function normalizar(texto) {
    return String(texto == null ? '' : texto)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');
  }

  // Filtra por título en español u original. Una consulta vacía regresa todo el catálogo.
  function buscarPorTitulo(peliculas, consulta) {
    const q = normalizar(consulta).trim();
    if (!q) return peliculas.slice();
    return peliculas.filter(function (p) {
      return normalizar(p.titulo).includes(q) || normalizar(p.tituloOriginal).includes(q);
    });
  }

  // Busca una película por id; acepta el id como número o como texto (viene de la URL).
  function buscarPorId(peliculas, id) {
    if (id === null || id === undefined || id === '') return null;
    const encontrada = peliculas.find(function (p) { return String(p.id) === String(id); });
    return encontrada || null;
  }

  // Películas similares (US-09): primero las del mismo subgénero, sin incluir la actual.
  // Si hay menos de "minimo", se completa con otras para no dejar la sección casi vacía.
  function elegirSimilares(peliculas, actual, maximo, minimo) {
    maximo = maximo || 6;
    minimo = minimo || 3;
    const otras = peliculas.filter(function (p) { return p.id !== actual.id; });
    const mismoSubgenero = otras.filter(function (p) { return p.subgenero === actual.subgenero; });
    let resultado = mismoSubgenero.slice(0, maximo);
    if (resultado.length < minimo) {
      const relleno = otras.filter(function (p) { return p.subgenero !== actual.subgenero; });
      resultado = resultado.concat(relleno.slice(0, minimo - resultado.length));
    }
    return resultado;
  }

  // Regresa la lista de problemas de una película (vacía si está completa).
  function validarPelicula(p) {
    const errores = [];
    if (!p || typeof p !== 'object') return ['no es un objeto'];
    CAMPOS_OBLIGATORIOS.forEach(function (campo) {
      const valor = p[campo];
      const vacio = valor === undefined || valor === null || valor === '' ||
        (Array.isArray(valor) && valor.length === 0);
      if (vacio) errores.push('falta ' + campo);
    });
    if (p.anio !== undefined && !(Number.isInteger(p.anio) && p.anio >= 1888 && p.anio <= new Date().getFullYear())) {
      errores.push('anio inválido');
    }
    if (p.duracion !== undefined && !(Number.isInteger(p.duracion) && p.duracion > 0)) {
      errores.push('duracion inválida');
    }
    if (p.calificacion !== undefined && !(typeof p.calificacion === 'number' && p.calificacion >= 0 && p.calificacion <= 10)) {
      errores.push('calificacion fuera de 0-10');
    }
    if (p.reparto !== undefined && !Array.isArray(p.reparto)) {
      errores.push('reparto debe ser una lista');
    }
    return errores;
  }

  // URL del tráiler incrustado, o null si la película no tiene (US-08: se oculta la sección).
  function urlTrailer(p) {
    if (!p || !p.trailerId) return null;
    return 'https://www.youtube.com/embed/' + encodeURIComponent(p.trailerId);
  }

  const api = {
    CAMPOS_OBLIGATORIOS: CAMPOS_OBLIGATORIOS,
    normalizar: normalizar,
    buscarPorTitulo: buscarPorTitulo,
    buscarPorId: buscarPorId,
    elegirSimilares: elegirSimilares,
    validarPelicula: validarPelicula,
    urlTrailer: urlTrailer
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.CodeFlixUtil = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
