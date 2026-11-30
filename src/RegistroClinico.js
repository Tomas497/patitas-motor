const { ListaEnlazada } = require("./ListaEnlazada");

class RegistroClinico {
  constructor(nombre) {
    this.nombre = nombre;
    this.atenciones = new ListaEnlazada(); // cada mascota guarda sus atenciones en una lista
  }

  agregarAtencion(atencion) {
    this.atenciones.agregarAlFinal(atencion); // respeto el orden en que llegan
  }

  obtenerHistorial() {
    return this.atenciones.aArreglo();
  }

  contarAtenciones() {
    return this.atenciones.obtenerTamanio();
  }

  costoTotal() {
    let total = 0;
    this.atenciones.recorrer((atencion) => {
      total += atencion.costo; // sumo el costo de cada atencion
    });
    return total;
  }

  ultimaVacunacion() {
    return this.atenciones.buscar((atencion) => atencion.motivo === "Vacunación anual"); // busco la vacunacion sin usar indices
  }
}

module.exports = { RegistroClinico };
