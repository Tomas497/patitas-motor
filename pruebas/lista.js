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

console.log("minireto 3: buscar, insertar y eliminar");

function comprobar(nombre, bien) {
  if (!bien) {
    fallos++;
  }
  console.log((bien ? "ok   " : "fallo") + " " + nombre);
}

console.log("buscar");
const listaBuscar = new ListaEnlazada();
listaBuscar.agregarAlFinal("A");
listaBuscar.agregarAlFinal("B");
listaBuscar.agregarAlFinal("C");
comprobar("encuentra la cabeza", listaBuscar.buscar((dato) => dato === "A") === "A");
comprobar("encuentra el medio", listaBuscar.buscar((dato) => dato === "B") === "B");
comprobar("encuentra la cola", listaBuscar.buscar((dato) => dato === "C") === "C");
comprobar("no encuentra nada", listaBuscar.buscar((dato) => dato === "Z") === null);
comprobar("busca en lista vacia", new ListaEnlazada().buscar((dato) => dato === "A") === null);
comprobar("la lista no cambio", JSON.stringify(listaBuscar.aArreglo()) === JSON.stringify(["A", "B", "C"]));
console.log("");

console.log("insertar despues de");
const listaVacia3 = new ListaEnlazada();
comprobar("en lista vacia devuelve false", listaVacia3.insertarDespuesDe((dato) => dato === "A", "X") === false);
revisar("en lista vacia no cambia nada", listaVacia3, []);

const listaSin = new ListaEnlazada();
listaSin.agregarAlFinal("A");
listaSin.agregarAlFinal("B");
comprobar("si no encuentra devuelve false", listaSin.insertarDespuesDe((dato) => dato === "Z", "X") === false);
revisar("si no encuentra no cambia nada", listaSin, ["A", "B"]);

const listaCabeza = new ListaEnlazada();
listaCabeza.agregarAlFinal("A");
listaCabeza.agregarAlFinal("B");
comprobar("despues de la cabeza devuelve true", listaCabeza.insertarDespuesDe((dato) => dato === "A", "X") === true);
revisar("despues de la cabeza", listaCabeza, ["A", "X", "B"]);

const listaMedio = new ListaEnlazada();
listaMedio.agregarAlFinal("A");
listaMedio.agregarAlFinal("B");
listaMedio.agregarAlFinal("C");
comprobar("despues del medio devuelve true", listaMedio.insertarDespuesDe((dato) => dato === "B", "X") === true);
revisar("despues del medio", listaMedio, ["A", "B", "X", "C"]);

const listaCola = new ListaEnlazada();
listaCola.agregarAlFinal("A");
listaCola.agregarAlFinal("B");
comprobar("despues de la cola devuelve true", listaCola.insertarDespuesDe((dato) => dato === "B", "X") === true);
revisar("despues de la cola", listaCola, ["A", "B", "X"]);
comprobar("la cola nueva termina en null", listaCola.cola.siguiente === null);

const listaUnica = new ListaEnlazada();
listaUnica.agregarAlFinal("A");
comprobar("despues del unico nodo devuelve true", listaUnica.insertarDespuesDe((dato) => dato === "A", "X") === true);
revisar("despues del unico nodo", listaUnica, ["A", "X"]);
comprobar("la cola es el nodo nuevo", listaUnica.cola.dato === "X");
console.log("");

console.log("eliminar");
const listaEliminarVacia = new ListaEnlazada();
comprobar("en lista vacia devuelve null", listaEliminarVacia.eliminar((dato) => dato === "A") === null);
revisar("en lista vacia no cambia nada", listaEliminarVacia, []);

const listaEliminarSin = new ListaEnlazada();
listaEliminarSin.agregarAlFinal("A");
listaEliminarSin.agregarAlFinal("B");
comprobar("si no encuentra devuelve null", listaEliminarSin.eliminar((dato) => dato === "Z") === null);
revisar("si no encuentra no cambia nada", listaEliminarSin, ["A", "B"]);

const listaEliminarCabeza = new ListaEnlazada();
listaEliminarCabeza.agregarAlFinal("A");
listaEliminarCabeza.agregarAlFinal("B");
listaEliminarCabeza.agregarAlFinal("C");
comprobar("elimina la cabeza y devuelve el dato", listaEliminarCabeza.eliminar((dato) => dato === "A") === "A");
revisar("elimina la cabeza", listaEliminarCabeza, ["B", "C"]);

const listaEliminarMedio = new ListaEnlazada();
listaEliminarMedio.agregarAlFinal("A");
listaEliminarMedio.agregarAlFinal("B");
listaEliminarMedio.agregarAlFinal("C");
comprobar("elimina el medio y devuelve el dato", listaEliminarMedio.eliminar((dato) => dato === "B") === "B");
revisar("elimina el medio", listaEliminarMedio, ["A", "C"]);

const listaEliminarCola = new ListaEnlazada();
listaEliminarCola.agregarAlFinal("A");
listaEliminarCola.agregarAlFinal("B");
listaEliminarCola.agregarAlFinal("C");
comprobar("elimina la cola y devuelve el dato", listaEliminarCola.eliminar((dato) => dato === "C") === "C");
revisar("elimina la cola", listaEliminarCola, ["A", "B"]);
comprobar("la cola nueva termina en null", listaEliminarCola.cola.siguiente === null);

const listaEliminarUnica = new ListaEnlazada();
listaEliminarUnica.agregarAlFinal("A");
comprobar("elimina el unico nodo y devuelve el dato", listaEliminarUnica.eliminar((dato) => dato === "A") === "A");
revisar("elimina el unico nodo", listaEliminarUnica, []);
comprobar("la lista quedo vacia", listaEliminarUnica.estaVacia() === true);
console.log("");
console.log(fallos === 0 ? "todos los casos dieron ok" : "hubo " + fallos + " caso con fallo");
