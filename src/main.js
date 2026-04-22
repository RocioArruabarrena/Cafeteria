import { Mesa } from './domain/Mesa.js';
import { renderMesas } from './app/render.js';
import { abrirModal, cerrarModal } from './app/eventos.js';

const mesas = [
  new Mesa(1, 2),
  new Mesa(2, 4, 'ocupada'),
  new Mesa(3, 4),
  new Mesa(4, 6, 'reservada'),
  new Mesa(5, 2, 'ocupada'),
  new Mesa(6, 4),
  new Mesa(7, 2),
  new Mesa(8, 8, 'ocupada'),
];

function actualizar() {
  renderMesas(mesas, (mesa) => abrirModal(mesa, cambiarEstado));
}

function cambiarEstado(id, nuevoEstado) {
  const mesa = mesas.find(m => m.id === id);
  if (mesa) {
    mesa.cambiarEstado(nuevoEstado);
    actualizar();
  }
}

document.getElementById('btn-nueva').onclick = () => {
  const cap = prompt('¿Capacidad de la nueva mesa?');
  if (!cap || isNaN(cap)) return;

  mesas.push(new Mesa(mesas.length + 1, parseInt(cap)));
  actualizar();
};

document.getElementById('overlay').onclick = (e) => {
  if (e.target.id === 'overlay') cerrarModal();
};

document.getElementById('modal-cancel').onclick = cerrarModal;

actualizar();