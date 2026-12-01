const { RegistroClinico } = require("./RegistroClinico");
const { Pila } = require("./Pila");

class Editor {
  constructor() {
    this.registros = new Map(); // un registro por mascota
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }

  obtenerRegistro(mascota) {
    if (!this.registros.has(mascota)) {
      this.registros.set(mascota, new RegistroClinico(mascota));
    }
    return this.registros.get(mascota);
  }

  agregar(mascota, atencion) {
    const registro = this.obtenerRegistro(mascota);
    registro.agregarAtencion(atencion);
    this.deshacerPila.apilar({ tipo: "agregar", mascota: mascota, atencion: atencion });
    this.rehacerPila = new Pila(); // una accion nueva borra lo que se podia rehacer
  }

  eliminar(mascota, condicion) {
    const registro = this.obtenerRegistro(mascota);
    const historial = registro.obtenerHistorial();
    let indice = -1;
    for (let i = 0; i < historial.length; i++) {
      if (condicion(historial[i])) {
        indice = i;
        break;
      }
    }
    if (indice === -1) {
      return null; // no habia nada que eliminar
    }
    const atencion = historial[indice];
    const anterior = indice === 0 ? null : historial[indice - 1]; // guardo la que iba antes
    registro.atenciones.eliminar(condicion);
    this.deshacerPila.apilar({
      tipo: "eliminar",
      mascota: mascota,
      atencion: atencion,
      anterior: anterior,
    });
    this.rehacerPila = new Pila();
    return atencion;
  }

  deshacer() {
    if (this.deshacerPila.estaVacia()) {
      return null;
    }
    const accion = this.deshacerPila.desapilar();
    const registro = this.obtenerRegistro(accion.mascota);
    if (accion.tipo === "agregar") {
      registro.atenciones.eliminar((dato) => dato === accion.atencion);
    } else {
      if (accion.anterior === null) {
        registro.atenciones.agregarAlInicio(accion.atencion);
      } else {
        registro.atenciones.insertarDespuesDe((dato) => dato === accion.anterior, accion.atencion);
      }
    }
    this.rehacerPila.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.rehacerPila.estaVacia()) {
      return null;
    }
    const accion = this.rehacerPila.desapilar();
    const registro = this.obtenerRegistro(accion.mascota);
    if (accion.tipo === "agregar") {
      registro.agregarAtencion(accion.atencion);
    } else {
      registro.atenciones.eliminar((dato) => dato === accion.atencion);
    }
    this.deshacerPila.apilar(accion);
    return accion;
  }

  historialDe(mascota) {
    return this.obtenerRegistro(mascota).obtenerHistorial();
  }
}

module.exports = { Editor };
