// Pruebas unitarias de js/utilidades.js (RNF-17).
// Ejecutar desde la raíz del proyecto: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const util = require('../js/utilidades.js');

const muestra = [
  { id: 1, titulo: 'Parásitos', tituloOriginal: 'Gisaengchung', subgenero: 'Social' },
  { id: 2, titulo: 'Roma', tituloOriginal: 'Roma', subgenero: 'Social' },
  { id: 3, titulo: 'El pianista', tituloOriginal: 'The Pianist', subgenero: 'Histórico' },
  { id: 4, titulo: 'Amores perros', tituloOriginal: 'Amores perros', subgenero: 'Social' },
  { id: 5, titulo: 'Una mente brillante', tituloOriginal: 'A Beautiful Mind', subgenero: 'Biográfico' },
  { id: 6, titulo: 'La milla verde', tituloOriginal: 'The Green Mile', subgenero: 'Social' }
];

test('PU-01 normalizar quita acentos y mayúsculas', () => {
  assert.equal(util.normalizar('PARÁSITOS'), 'parasitos');
  assert.equal(util.normalizar('Réquiem por un sueño'), 'requiem por un sueno');
  assert.equal(util.normalizar(null), '');
});

test('PU-02 búsqueda no distingue mayúsculas ni acentos (US-10)', () => {
  const r = util.buscarPorTitulo(muestra, 'parasitos');
  assert.deepEqual(r.map(p => p.id), [1]);
});

test('PU-03 búsqueda también encuentra por título original', () => {
  const r = util.buscarPorTitulo(muestra, 'pianist');
  assert.deepEqual(r.map(p => p.id), [3]);
});

test('PU-04 búsqueda sin resultados regresa lista vacía (RF-15)', () => {
  assert.equal(util.buscarPorTitulo(muestra, 'xyz123').length, 0);
});

test('PU-05 consulta vacía restaura el catálogo completo (US-10)', () => {
  assert.equal(util.buscarPorTitulo(muestra, '').length, muestra.length);
  assert.equal(util.buscarPorTitulo(muestra, '   ').length, muestra.length);
  assert.notEqual(util.buscarPorTitulo(muestra, ''), muestra, 'debe regresar una copia');
});

test('PU-06 buscarPorId acepta número o texto de la URL (RF-09)', () => {
  assert.equal(util.buscarPorId(muestra, 3).titulo, 'El pianista');
  assert.equal(util.buscarPorId(muestra, '3').titulo, 'El pianista');
});

test('PU-07 buscarPorId regresa null si no existe (US-07 "Película no encontrada")', () => {
  assert.equal(util.buscarPorId(muestra, '999'), null);
  assert.equal(util.buscarPorId(muestra, null), null);
  assert.equal(util.buscarPorId(muestra, ''), null);
  assert.equal(util.buscarPorId(muestra, 'abc'), null);
});

test('PU-08 similares: mismo subgénero y sin la película actual (US-09)', () => {
  const r = util.elegirSimilares(muestra, muestra[0], 6, 3);
  assert.ok(r.every(p => p.subgenero === 'Social'));
  assert.ok(!r.some(p => p.id === 1));
  assert.equal(r.length, 3);
});

test('PU-09 similares: respeta el máximo', () => {
  const r = util.elegirSimilares(muestra, muestra[0], 2, 1);
  assert.equal(r.length, 2);
});

test('PU-10 similares: completa hasta el mínimo si el subgénero tiene pocas', () => {
  const r = util.elegirSimilares(muestra, muestra[4], 6, 3); // único Biográfico
  assert.equal(r.length, 3);
  assert.ok(!r.some(p => p.id === 5));
});

test('PU-11 validarPelicula detecta campos faltantes e inválidos (US-06)', () => {
  const errores = util.validarPelicula({ id: 1, titulo: 'X', anio: 3000, calificacion: 11, reparto: [] });
  assert.ok(errores.includes('falta director'));
  assert.ok(errores.includes('falta reparto'));
  assert.ok(errores.includes('anio inválido'));
  assert.ok(errores.includes('calificacion fuera de 0-10'));
});

test('PU-12 urlTrailer regresa null sin tráiler y una URL de YouTube con tráiler (US-08)', () => {
  assert.equal(util.urlTrailer({ trailerId: '' }), null);
  assert.equal(util.urlTrailer({}), null);
  assert.equal(util.urlTrailer({ trailerId: 'abc123' }), 'https://www.youtube.com/embed/abc123');
});
