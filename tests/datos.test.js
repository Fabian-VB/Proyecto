// Pruebas de los datos reales del catálogo (RF-05 a RF-08, US-06).
// Ejecutar desde la raíz del proyecto: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const PELICULAS = require('../js/peliculas.js');
const { validarPelicula } = require('../js/utilidades.js');

const raiz = path.join(__dirname, '..');

test('PD-01 el catálogo tiene entre 12 y 20 películas (RF-08)', () => {
  assert.ok(PELICULAS.length >= 12 && PELICULAS.length <= 20, 'hay ' + PELICULAS.length);
});

test('PD-02 todas las películas son del género Drama (RF-05)', () => {
  const otras = PELICULAS.filter(p => p.genero !== 'Drama').map(p => p.titulo);
  assert.deepEqual(otras, []);
});

test('PD-03 cada película tiene todos los campos de US-06 y valores válidos', () => {
  const problemas = PELICULAS
    .map(p => ({ titulo: p.titulo, errores: validarPelicula(p) }))
    .filter(r => r.errores.length);
  assert.deepEqual(problemas, []);
});

test('PD-04 los ids no se repiten', () => {
  const ids = PELICULAS.map(p => p.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('PD-05 cada póster existe en assets/ (RF-06)', () => {
  const faltan = PELICULAS.filter(p => !fs.existsSync(path.join(raiz, p.poster))).map(p => p.poster);
  assert.deepEqual(faltan, []);
});

test('PD-06 los pósters pesan menos de 300 KB (RNF-07)', () => {
  const pesados = PELICULAS
    .filter(p => fs.statSync(path.join(raiz, p.poster)).size > 300 * 1024)
    .map(p => p.poster);
  assert.deepEqual(pesados, []);
});

test('PD-07 cada película tiene al menos 3 similares (US-09)', () => {
  const { elegirSimilares } = require('../js/utilidades.js');
  PELICULAS.forEach(p => {
    const s = elegirSimilares(PELICULAS, p, 6, 3);
    assert.ok(s.length >= 3 && s.length <= 6, p.titulo);
  });
});

test('PD-08 cada película tiene un id de tráiler con formato de YouTube (US-08)', () => {
  const malos = PELICULAS
    .filter(p => !/^[A-Za-z0-9_-]{11}$/.test(p.trailerId || ''))
    .map(p => p.titulo);
  assert.deepEqual(malos, []);
});
