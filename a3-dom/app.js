const rifas = [
  { id: 1, premio: 'Bicicleta', precio: 15, activa: true },
  { id: 2, premio: 'Audífonos', precio: 10, activa: true },
  { id: 3, premio: 'Tablet', precio: 25, activa: false },
  { id: 4, premio: 'Parlante', precio: 12, activa: true },
  { id: 5, premio: 'Mochila', precio: 8, activa: true },
  { id: 6, premio: 'Reloj', precio: 18, activa: false },
  { id: 7, premio: 'Cafetera', precio: 20, activa: true },
  { id: 8, premio: 'Vale de compra', precio: 10, activa: false },
];

const buscar = document.querySelector('#buscar');
const tarjetas = document.querySelector('#tarjetas');
const resultados = document.querySelector('#resultados');
const formulario = document.querySelector('form');
const premio = document.querySelector('#premio');
const precio = document.querySelector('#precio');
const activa = document.querySelector('#activa');
const mensaje = document.querySelector('#mensaje');

function normalizar(texto) {
  return texto.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

function crearTarjeta(rifa) {
  const tarjeta = document.createElement('article');
  const estado = document.createElement('span');
  const titulo = document.createElement('h3');
  const costo = document.createElement('p');

  estado.className = rifa.activa ? 'etiqueta disponible' : 'etiqueta';
  estado.textContent = rifa.activa ? 'Activa' : 'Inactiva';
  titulo.textContent = rifa.premio;
  costo.textContent = 'Bs. ' + rifa.precio.toFixed(2) + ' por boleto';
  tarjeta.append(estado, titulo, costo);
  return tarjeta;
}

function mostrarRifas() {
  const termino = normalizar(buscar.value);
  const visibles = rifas.filter(rifa => normalizar(rifa.premio).includes(termino));
  tarjetas.replaceChildren(...visibles.map(crearTarjeta));
  resultados.textContent = visibles.length
    ? visibles.length + ' de ' + rifas.length + ' rifas'
    : 'No se encontraron rifas con ese nombre.';
}

buscar.addEventListener('input', mostrarRifas);

formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  premio.removeAttribute('aria-invalid');
  precio.removeAttribute('aria-invalid');
  const nombre = premio.value.trim();
  const monto = precio.valueAsNumber;
  const campoInvalido = !nombre ? premio : !precio.validity.valid ? precio : null;

  if (campoInvalido) {
    mensaje.className = 'error';
    if (!nombre) {
      mensaje.textContent = 'Escribe el nombre del premio.';
    } else if (precio.validity.valueMissing && !precio.validity.badInput) {
      mensaje.textContent = 'Ingresa el precio por boleto.';
    } else {
      mensaje.textContent = 'Ingresa un precio mayor a cero con hasta dos decimales.';
    }
    campoInvalido.setAttribute('aria-invalid', 'true');
    campoInvalido.focus();
    return;
  }

  const id = Math.max(...rifas.map(rifa => rifa.id)) + 1;
  rifas.unshift({ id, premio: nombre, precio: monto, activa: activa.checked });
  formulario.reset();
  buscar.value = '';
  mostrarRifas();
  mensaje.className = '';
  mensaje.textContent = 'Rifa agregada: ' + nombre + '.';
  premio.focus();
});

mostrarRifas();
