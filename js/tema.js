// Alterna el modo oscuro y recuerda la elección en localStorage.
// Requiere que js/tema-temprano.js ya haya aplicado el tema inicial.

(function () {
  const boton = document.getElementById('tema-boton');
  if (!boton) return;

  const icono = document.createElement('span');
  icono.setAttribute('aria-hidden', 'true');
  const texto = document.createElement('span');
  texto.className = 'tema-boton__texto';
  boton.replaceChildren(icono, texto);

  function actualizarBoton(oscuro) {
    boton.setAttribute('aria-pressed', String(oscuro));
    boton.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    icono.textContent = oscuro ? '☀️' : '🌙';
    texto.textContent = oscuro ? 'Modo claro' : 'Modo oscuro';
  }

  actualizarBoton(document.documentElement.getAttribute('data-tema') === 'oscuro');

  boton.addEventListener('click', function () {
    const oscuro = document.documentElement.getAttribute('data-tema') !== 'oscuro';
    if (oscuro) {
      document.documentElement.setAttribute('data-tema', 'oscuro');
    } else {
      document.documentElement.removeAttribute('data-tema');
    }
    try {
      localStorage.setItem('codeflix-tema', oscuro ? 'oscuro' : 'claro');
    } catch (e) {
      // Modo privado o almacenamiento bloqueado: el tema igual cambia, solo no se recuerda.
    }
    actualizarBoton(oscuro);
  });
})();
