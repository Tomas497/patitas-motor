const { Cola } = require("../src/Cola");

let fallos = 0;

function comprobar(nombre, bien) {
  if (!bien) {
    fallos++;
  }
  console.log((bien ? "ok   " : "fallo") + " " + nombre);
}

function crearTurno(mascota, tutor, horaLlegada, motivo) {
  return { mascota: mascota, tutor: tutor, horaLlegada: horaLlegada, motivo: motivo };
}

const turnos = [
  crearTurno("Lola", "Ana", "08:00", "Vacunación"),
  crearTurno("Toby", "Carlos", "08:10", "Control de peso"),
  crearTurno("Mía", "Luisa", "08:20", "Limpieza dental"),
  crearTurno("Nala", "Pedro", "08:30", "Consulta"),
  crearTurno("Simón", "Sara", "08:40", "Urgencia"),
];

const cola = new Cola();

comprobar("empieza vacia", cola.estaVacia() === true);
comprobar("empieza con tamanio 0", cola.tamanio() === 0);
comprobar("verFrente en vacia devuelve null", cola.verFrente() === null);
comprobar("desencolar en vacia devuelve null", cola.desencolar() === null);
comprobar("sigue con frente null", cola.frente === null);
comprobar("sigue con final null", cola.final === null);
console.log("");

for (let i = 0; i < turnos.length; i++) {
  cola.encolar(turnos[i]);
}

comprobar("quedan cinco turnos", cola.tamanio() === 5);
comprobar("el frente es el primero que llego", cola.verFrente().mascota === "Lola");
console.log("");

console.log("turnos en orden de llegada:");
for (let i = 0; i < turnos.length; i++) {
  const turno = cola.desencolar();
  comprobar("sale " + turnos[i].mascota, turno !== null && turno.mascota === turnos[i].mascota);
  comprobar("el tamanio baja a " + (turnos.length - i - 1), cola.tamanio() === turnos.length - i - 1);
}

comprobar("queda vacia", cola.estaVacia() === true);
comprobar("frente vuelve a null", cola.frente === null);
comprobar("final vuelve a null", cola.final === null);
comprobar("desencolar de nuevo devuelve null", cola.desencolar() === null);
console.log("");
console.log(fallos === 0 ? "todos los casos dieron ok" : "hubo " + fallos + " caso con fallo");

function llenarTurnos(cantidad) {
  const lista = [];
  for (let i = 0; i < cantidad; i++) {
    lista.push(crearTurno("Mascota " + i, "Tutor " + i, "08:00", "Control"));
  }
  return lista;
}

const cantidad = 100000;
const muchos = llenarTurnos(cantidad);

console.log("");
console.log("comparacion con arreglo usando push y shift");

const colaGrande = new Cola();
console.time("cola: encolar 100000");
for (let i = 0; i < muchos.length; i++) {
  colaGrande.encolar(muchos[i]);
}
console.timeEnd("cola: encolar 100000");

console.time("cola: desencolar 100000");
while (!colaGrande.estaVacia()) {
  colaGrande.desencolar();
}
console.timeEnd("cola: desencolar 100000");

const arreglo = [];
console.time("arreglo: encolar 100000");
for (let i = 0; i < muchos.length; i++) {
  arreglo.push(muchos[i]);
}
console.timeEnd("arreglo: encolar 100000");

console.time("arreglo: desencolar 100000");
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("arreglo: desencolar 100000");
