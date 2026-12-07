// Aplica el tema guardado ANTES de pintar la página (evita el parpadeo de tema).
// Este script se carga sin "defer" a propósito: debe ejecutarse antes del primer render.
(function () {
  var guardado = null;
  try {
    guardado = localStorage.getItem('codeflix-tema');
  } catch (e) {
    guardado = null;
  }
  var oscuro = guardado === 'oscuro' || (!guardado && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (oscuro) document.documentElement.setAttribute('data-tema', 'oscuro');
})();
