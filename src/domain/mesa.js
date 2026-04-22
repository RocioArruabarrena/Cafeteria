export class Mesa {
  constructor(id, capacidad, estado = 'libre') {
    this.id = id;
    this.capacidad = capacidad;
    this.estado = estado;
  }

  cambiarEstado(nuevoEstado) {
    this.estado = nuevoEstado;
  }
}