// Lista de favoritos guardada en este navegador (localStorage).
// Sin cuentas de usuario: no se comparte entre dispositivos ni visitantes.
// Expone window.Favoritos porque varios scripts (catalogo.js, portada.js, detalle.js,
// favoritos-pagina.js) necesitan la misma lista.

window.Favoritos = (function () {
  const CLAVE = 'codeflix-favoritos';

  function obtener() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) || '[]');
      return Array.isArray(datos) ? datos : [];
    } catch (e) {
      return [];
    }
  }

  function guardar(lista) {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  function es(id) {
    return obtener().indexOf(id) !== -1;
  }

  function alternar(id) {
    const lista = obtener();
    const indice = lista.indexOf(id);
    if (indice === -1) {
      lista.push(id);
    } else {
      lista.splice(indice, 1);
    }
    guardar(lista);
    return indice === -1; // true si quedó marcada como favorita
  }

  // conTexto: botón con etiqueta visible (ficha de detalle) en vez de solo ícono (tarjetas)
  function crearBoton(id, conTexto) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'favorito-boton' + (conTexto ? ' favorito-boton--texto' : '');

    function pintar(activo) {
      boton.setAttribute('aria-pressed', String(activo));
      boton.classList.toggle('favorito-boton--activo', activo);
      const icono = activo ? '♥' : '♡';
      if (conTexto) {
        boton.textContent = icono + ' ' + (activo ? 'Quitar de favoritos' : 'Agregar a favoritos');
      } else {
        boton.textContent = icono;
        boton.setAttribute('aria-label', activo ? 'Quitar de favoritos' : 'Agregar a favoritos');
      }
    }

    pintar(es(id));

    boton.addEventListener('click', function (evento) {
      evento.preventDefault();
      evento.stopPropagation();
      pintar(alternar(id));
    });

    return boton;
  }

  return { obtener: obtener, es: es, alternar: alternar, crearBoton: crearBoton };
})();
