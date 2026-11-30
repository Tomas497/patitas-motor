const { RegistroClinico } = require("./RegistroClinico");

function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

function mostrarRegistro(registro) {
  console.log("Historial de " + registro.nombre);
  registro.obtenerHistorial().forEach((atencion) => {
    console.log(
      atencion.fecha +
        " - " +
        atencion.motivo +
        " - " +
        atencion.veterinario +
        " - " +
        pesos(atencion.costo)
    );
  });
  console.log("Atenciones: " + registro.contarAtenciones());
  console.log("Costo total: " + pesos(registro.costoTotal()));

  const vacuna = registro.ultimaVacunacion();
  if (vacuna === null) {
    console.log("Ultima vacunacion: sin registro");
  } else {
    console.log(
      "Ultima vacunacion: " +
        vacuna.fecha +
        " - " +
        vacuna.motivo +
        " - " +
        vacuna.veterinario
    );
  }
  console.log("");
}

const lola = new RegistroClinico("Lola");
lola.agregarAtencion({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
lola.agregarAtencion({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
lola.agregarAtencion({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

const toby = new RegistroClinico("Toby");
toby.agregarAtencion({
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. Gómez",
  costo: 60000,
});
toby.agregarAtencion({
  fecha: "12/01",
  motivo: "Radiografía de pata",
  veterinario: "Dr. Gómez",
  costo: 120000,
});
toby.agregarAtencion({
  fecha: "05/04",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const mia = new RegistroClinico("Mía");
mia.agregarAtencion({
  fecha: "18/02",
  motivo: "Esterilización",
  veterinario: "Dra. Ríos",
  costo: 280000,
});
mia.agregarAtencion({
  fecha: "25/02",
  motivo: "Control posquirúrgico",
  veterinario: "Dra. Ríos",
  costo: 0,
});

mostrarRegistro(lola);
mostrarRegistro(toby);
mostrarRegistro(mia);

console.log("Resumen");
console.log("Lola: " + lola.contarAtenciones() + " atenciones, " + pesos(lola.costoTotal()));
console.log("Toby: " + toby.contarAtenciones() + " atenciones, " + pesos(toby.costoTotal()));
console.log("Mía: " + mia.contarAtenciones() + " atenciones, " + pesos(mia.costoTotal()));
