export const etiquetas = {
  libre: 'Libre',
  ocupada: 'Ocupada',
  reservada: 'Reservada'
};

export function renderMesas(mesas, onClickMesa) {
  const grid = document.getElementById('mesas-grid');
  grid.innerHTML = '';

  mesas.forEach(m => {
    const div = document.createElement('div');
    div.className = `mesa ${m.estado}`;

    div.innerHTML = `
      <div class="mesa-numero">${m.id}</div>
      <div class="mesa-cap">${m.capacidad} personas</div>
      <div class="mesa-estado">${etiquetas[m.estado]}</div>
    `;

    div.onclick = () => onClickMesa(m);
    grid.appendChild(div);
  });

  document.getElementById('cnt-libre').textContent =
    mesas.filter(m => m.estado === 'libre').length;

  document.getElementById('cnt-ocupada').textContent =
    mesas.filter(m => m.estado === 'ocupada').length;

  document.getElementById('cnt-reservada').textContent =
    mesas.filter(m => m.estado === 'reservada').length;
}