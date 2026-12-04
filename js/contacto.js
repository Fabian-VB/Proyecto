// Validación del formulario de contacto y envío de respuestas por correo con EmailJS.

// Cuenta de EmailJS ======
const EMAILJS = {
  publicKey: '0yOPiB0jQ-kKtvEhf',
  serviceId: 'service_pqad35n',
  templateId: 'template_ax3vo4u'
};

(function () {
  const form = document.getElementById('contacto');
  const gracias = document.getElementById('gracias');
  const resumen = document.getElementById('resumen');
  const reiniciar = document.getElementById('reiniciar');
  const errEnvio = document.getElementById('err-envio');
  if (!form || !gracias || !resumen) return;

  const obligatorios = [
    { campo: 'frecuencia', error: 'err-frecuencia' },
    { campo: 'tipos', error: 'err-tipos' },
    { campo: 'calificacion', error: 'err-calificacion' }
  ];

  const etiquetas = {
    nombre: 'Nombre',
    frecuencia: 'Frecuencia con la que ves drama',
    tipos: 'Tipos de drama favoritos',
    calificacion: 'Calificación del catálogo',
    recomendacion: 'Película recomendada',
    comentarios: 'Qué mejorarías'
  };

  function emailjsListo() {
    const llenos = Object.values(EMAILJS).every(function (v) { return v && v.indexOf('TU_') !== 0; });
    return llenos && typeof emailjs !== 'undefined';
  }

  function marcarError(r, hayError) {
    const mensaje = document.getElementById(r.error);
    mensaje.hidden = !hayError;
    mensaje.closest('fieldset').classList.toggle('campo--error', hayError);
  }

  function limpiarErrores() {
    obligatorios.forEach(function (r) { marcarError(r, false); });
    if (errEnvio) errEnvio.hidden = true;
  }

  function mostrarErrorEnvio(texto) {
    if (!errEnvio) return;
    errEnvio.textContent = texto;
    errEnvio.hidden = false;
  }

  // Convierte el formulario en un objeto { clave: texto }
  function leerRespuestas() {
    const datos = new FormData(form);
    const respuestas = {};
    Object.keys(etiquetas).forEach(function (clave) {
      const valores = datos.getAll(clave).map(function (v) { return String(v).trim(); }).filter(Boolean);
      respuestas[clave] = valores.length ? valores.join(', ') : 'Sin respuesta';
    });
    return respuestas;
  }

  form.addEventListener('change', function (e) {
    const regla = obligatorios.find(function (r) { return r.campo === e.target.name; });
    if (regla) marcarError(regla, false);
  });

  form.addEventListener('reset', limpiarErrores);

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let primerInvalido = null;
    obligatorios.forEach(function (r) {
      const ok = form.querySelectorAll('input[name="' + r.campo + '"]:checked').length > 0;
      marcarError(r, !ok);
      if (!ok && !primerInvalido) {
        primerInvalido = form.querySelector('input[name="' + r.campo + '"]');
      }
    });

    if (primerInvalido) {
      primerInvalido.focus();
      return;
    }

    enviar(leerRespuestas());
  });

  function enviar(respuestas) {
    if (errEnvio) errEnvio.hidden = true;

    if (!emailjsListo()) {
      console.error('Contacto: EmailJS no está configurado o no cargó. Revisa EMAILJS en js/contacto.js y tu conexión a internet.');
      mostrarErrorEnvio('El envío todavía no está configurado. Intenta de nuevo más tarde.');
      return;
    }

    const boton = form.querySelector('button[type="submit"]');
    const textoOriginal = boton.textContent;
    boton.disabled = true;
    boton.textContent = 'Enviando…';

    // Los nombres de estas variables deben coincidir con las {{llaves}} de tu plantilla en EmailJS
    const parametros = {
      nombre: respuestas.nombre === 'Sin respuesta' ? 'Anónimo' : respuestas.nombre,
      frecuencia: respuestas.frecuencia,
      tipos: respuestas.tipos,
      calificacion: respuestas.calificacion,
      recomendacion: respuestas.recomendacion,
      comentarios: respuestas.comentarios
    };

    emailjs
      .send(EMAILJS.serviceId, EMAILJS.templateId, parametros, { publicKey: EMAILJS.publicKey })
      .then(
        function () { mostrarGracias(respuestas); },
        function (err) {
          console.error('Contacto: falló el envío con EmailJS.', err);
          mostrarErrorEnvio('No se pudieron enviar tus respuestas. Revisa tu conexión e inténtalo de nuevo.');
        }
      )
      .finally(function () {
        boton.disabled = false;
        boton.textContent = textoOriginal;
      });
  }

  function mostrarGracias(respuestas) {
    resumen.replaceChildren();

    Object.keys(etiquetas).forEach(function (clave) {
      const dt = document.createElement('dt');
      dt.textContent = etiquetas[clave];
      const dd = document.createElement('dd');
      dd.textContent = respuestas[clave];
      resumen.append(dt, dd);
    });

    form.hidden = true;
    gracias.hidden = false;
    gracias.focus();
    gracias.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (reiniciar) {
    reiniciar.addEventListener('click', function () {
      form.reset();
      gracias.hidden = true;
      form.hidden = false;
      document.getElementById('nombre').focus();
    });
  }
})();
