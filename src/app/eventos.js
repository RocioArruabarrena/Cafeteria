import { etiquetas } from './render.js';

let mesaSeleccionada = null;

export function abrirModal(mesa, cambiarEstado) {
  mesaSeleccionada = mesa;

  document.getElementById('modal-titulo').textContent =
    `Mesa ${mesa.id} — ${mesa.capacidad} personas`;

  const btns = document.getElementById('modal-btns');
  btns.innerHTML = '';

  const acciones = {
    libre: [
      ['Marcar como ocupada','ocupada'],
      ['Marcar como reservada','reservada']
    ],
    ocupada: [
      ['Liberar mesa','libre'],
      ['Ver pedido','']
    ],
    reservada: [
      ['Confirmar llegada','ocupada'],
      ['Cancelar reserva','libre']
    ]
  };

  acciones[mesa.estado].forEach(([label, nuevoEstado]) => {
    const b = document.createElement('button');
    b.className = 'modal-btn';
    b.textContent = label;

    if (nuevoEstado) {
      b.onclick = () => {
        cambiarEstado(mesa.id, nuevoEstado);
        cerrarModal();
      };
    } else {
      b.onclick = () => {
        alert('Módulo de pedidos — próximo sprint 🚧');
        cerrarModal();
      };
    }

    btns.appendChild(b);
  });

  document.getElementById('overlay').classList.add('open');
}

export function cerrarModal() {
  document.getElementById('overlay').classList.remove('open');
}