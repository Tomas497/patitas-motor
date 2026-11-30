const { ListaEnlazada } = require("../src/ListaEnlazada");

let fallos = 0;

function revisar(nombre, lista, esperado) {
  const datos = lista.aArreglo();
  const datosOk = JSON.stringify(datos) === JSON.stringify(esperado);
  const tamanioOk = lista.obtenerTamanio() === esperado.length;
  const cabezaOk =
    esperado.length === 0
      ? lista.cabeza === null
      : lista.cabeza !== null && lista.cabeza.dato === esperado[0];
  const colaOk =
    esperado.length === 0
      ? lista.cola === null
      : lista.cola !== null && lista.cola.dato === esperado[esperado.length - 1];
  const finOk = lista.cola === null || lista.cola.siguiente === null; // la cola siempre termina en null

  const todoOk = datosOk && tamanioOk && cabezaOk && colaOk && finOk; // reviso todo junto
  if (!todoOk) {
    fallos++;
  }

  console.log((todoOk ? "ok   " : "fallo") + " " + nombre);
  console.log(
    "      datos: " + JSON.stringify(datos) + " | tamanio: " + lista.obtenerTamanio()
  );
}

console.log("lista vacia, agregar al final");
const lista1 = new ListaEnlazada();
console.log("      esta vacia antes: " + (lista1.estaVacia() ? "si" : "no"));
lista1.agregarAlFinal("A");
revisar("agregar al final en lista vacia", lista1, ["A"]);
console.log("      cabeza y cola son el mismo nodo: " + (lista1.cabeza === lista1.cola ? "si" : "no"));
console.log("");

console.log("lista vacia, agregar al inicio");
const lista2 = new ListaEnlazada();
console.log("      esta vacia antes: " + (lista2.estaVacia() ? "si" : "no"));
lista2.agregarAlInicio("A");
revisar("agregar al inicio en lista vacia", lista2, ["A"]);
console.log("      cabeza y cola son el mismo nodo: " + (lista2.cabeza === lista2.cola ? "si" : "no"));
console.log("");

console.log("lista con un nodo, agregar al final");
const lista3 = new ListaEnlazada();
lista3.agregarAlFinal("A");
lista3.agregarAlFinal("B");
revisar("agregar al final con un nodo", lista3, ["A", "B"]);
console.log("");

console.log("lista con un nodo, agregar al inicio");
const lista4 = new ListaEnlazada();
lista4.agregarAlFinal("A");
lista4.agregarAlInicio("B");
revisar("agregar al inicio con un nodo", lista4, ["B", "A"]);
console.log("");

console.log("lista con varios nodos, agregar al final");
const lista5 = new ListaEnlazada();
lista5.agregarAlFinal("A");
lista5.agregarAlFinal("B");
lista5.agregarAlFinal("C");
revisar("agregar al final con varios nodos", lista5, ["A", "B", "C"]);
console.log("");

console.log("lista con varios nodos, agregar al inicio");
const lista6 = new ListaEnlazada();
lista6.agregarAlFinal("A");
lista6.agregarAlFinal("B");
lista6.agregarAlInicio("C");
revisar("agregar al inicio con varios nodos", lista6, ["C", "A", "B"]);
console.log("");

const vacia = new ListaEnlazada();
console.log("lista nueva vacia: " + (vacia.estaVacia() ? "si" : "no") + " | tamanio: " + vacia.obtenerTamanio());
console.log("");
console.log(fallos === 0 ? "todos los casos dieron ok" : "hubo " + fallos + " caso con fallo");
