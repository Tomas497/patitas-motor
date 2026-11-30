const { Cola } = require("./Cola");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar(); // primero atiendo las urgencias
    }
    if (!this.generales.estaVacia()) {
      return this.generales.desencolar();
    }
    return null;
  }

  hayPacientes() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = { Recepcion };
