
const boton = document.querySelector('.menu-boton');
const menu = document.getElementById('menu-principal');

function alternarMenu() {
  const abierto = menu.classList.toggle('menu--abierto');
  boton.setAttribute('aria-expanded', String(abierto));
}

if (boton && menu) {
  boton.addEventListener('click', alternarMenu);
}
