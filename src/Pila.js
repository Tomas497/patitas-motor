const { Nodo } = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope; // el nuevo queda arriba del anterior
    this.tope = nuevo;
    this.cantidad++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const nodo = this.tope;
    this.tope = nodo.siguiente; // bajo el tope al siguiente
    this.cantidad--;
    return nodo.dato;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }
}

module.exports = { Pila };
