const { Nodo } = require("../src/Nodo");

const vacunacion = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const control = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const limpieza = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// enlazo los nodos a mano, en orden cronologico
vacunacion.siguiente = control;
control.siguiente = limpieza;

const cabeza = vacunacion;

console.log("Historial de Lola");
let actual = cabeza;
let total = 0;
while (actual !== null) {
  const atencion = actual.dato;
  console.log(
    atencion.fecha +
      " - " +
      atencion.motivo +
      " - " +
      atencion.veterinario +
      " - $" +
      atencion.costo.toLocaleString("es-CO")
  );
  total += atencion.costo;
  actual = actual.siguiente;
}
console.log("Costo total: $" + total.toLocaleString("es-CO"));

// pierdo el enlace a proposito para ver que pasa con el recorrido
vacunacion.siguiente = null;
console.log("");
console.log("Despues de perder el enlace:");
actual = cabeza;
while (actual !== null) {
  console.log(actual.dato.motivo);
  actual = actual.siguiente;
}
