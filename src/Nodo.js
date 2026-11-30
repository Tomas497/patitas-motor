// un nodo guarda una atencion y una referencia al nodo que viene despues
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = { Nodo };
