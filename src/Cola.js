const { Nodo } = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo; // engancho el nuevo despues del final
      this.final = nuevo;
    }
    this.cantidad++;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const nodo = this.frente;
    this.frente = nodo.siguiente; // el frente pasa al siguiente
    if (this.frente === null) {
      this.final = null; // si quedo vacia, final tambien vuelve a null
    }
    this.cantidad--;
    return nodo.dato;
  }

  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }
}

module.exports = { Cola };
