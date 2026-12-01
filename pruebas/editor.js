const { Pila } = require("../src/Pila");
const { Editor } = require("../src/Editor");

let fallos = 0;

function comprobar(nombre, bien) {
  if (!bien) {
    fallos++;
  }
  console.log((bien ? "ok   " : "fallo") + " " + nombre);
}

function contenido(pila) {
  const datos = [];
  let actual = pila.tope;
  while (actual !== null) {
    datos.push(actual.dato);
    actual = actual.siguiente;
  }
  return datos;
}

function nombreAccion(accion) {
  if (accion.tipo === "agregar") {
    return "agregar " + accion.atencion.motivo;
  }
  return "eliminar " + accion.atencion.motivo;
}

function listaPila(pila) {
  const acciones = contenido(pila);
  if (acciones.length === 0) {
    return "vacia";
  }
  return acciones.map(nombreAccion).join(", ");
}

console.log("pila");
const pila = new Pila();
comprobar("empieza vacia", pila.estaVacia() === true);
comprobar("empieza con tamanio 0", pila.tamanio() === 0);
comprobar("verTope en vacia devuelve null", pila.verTope() === null);
comprobar("desapilar en vacia devuelve null", pila.desapilar() === null);
pila.apilar("A");
pila.apilar("B");
comprobar("verTope devuelve B", pila.verTope() === "B");
comprobar("tamanio es 2", pila.tamanio() === 2);
comprobar("desapilar devuelve B", pila.desapilar() === "B");
comprobar("desapilar devuelve A", pila.desapilar() === "A");
comprobar("queda vacia", pila.estaVacia() === true);
console.log("");

console.log("editor");
const editor = new Editor();
const mascota = "Lola";
const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

function revisar(paso, esperado) {
  const historial = editor.historialDe(mascota).map((atencion) => atencion.motivo);
  const bien = JSON.stringify(historial) === JSON.stringify(esperado);
  if (!bien) {
    fallos++;
  }
  console.log(paso + " -> " + (bien ? "ok" : "fallo"));
  console.log("   historial: " + (historial.length === 0 ? "vacia" : historial.join(", ")));
  console.log("   deshacer (tope primero): " + listaPila(editor.deshacerPila));
  console.log("   rehacer (tope primero): " + listaPila(editor.rehacerPila));
}

editor.agregar(mascota, A);
revisar("1. agregar A", ["A"]);

editor.agregar(mascota, B);
revisar("2. agregar B", ["A", "B"]);

editor.eliminar(mascota, (atencion) => atencion.motivo === "A");
revisar("3. eliminar A", ["B"]);

editor.deshacer();
revisar("4. deshacer", ["A", "B"]);

editor.deshacer();
revisar("5. deshacer", ["A"]);

editor.rehacer();
revisar("6. rehacer", ["A", "B"]);

editor.agregar(mascota, C);
revisar("7. agregar C", ["A", "B", "C"]);

const nada = editor.rehacer();
revisar("8. rehacer", ["A", "B", "C"]);
comprobar("el ultimo rehacer devuelve null", nada === null);
console.log("");

const editorVacio = new Editor();
comprobar("deshacer en pila vacia devuelve null", editorVacio.deshacer() === null);
comprobar("rehacer en pila vacia devuelve null", editorVacio.rehacer() === null);
comprobar("eliminar algo inexistente devuelve null", editorVacio.eliminar("Lola", (atencion) => atencion.motivo === "Z") === null);
console.log("");
console.log(fallos === 0 ? "todos los casos dieron ok" : "hubo " + fallos + " caso con fallo");
