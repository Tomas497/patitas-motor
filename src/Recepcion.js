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
    if (!this.hayPacientes()) {
      console.log("No hay pacientes en la sala de espera."); // aviso y no fallo
      return null;
    }
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar(); // primero atiendo las urgencias
    }
    return this.generales.desencolar();
  }

  hayPacientes() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = { Recepcion };
