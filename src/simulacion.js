const { Recepcion } = require("./Recepcion");

const DURACION = 20;

const turnos = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", hora: "8:00" },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", hora: "8:05" },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", hora: "8:10" },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", hora: "8:20" },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", hora: "8:25" },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", hora: "8:40" },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", hora: "9:00" },
];

function aMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

function aHora(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return horas + ":" + (resto < 10 ? "0" + resto : resto);
}

const recepcion = new Recepcion();
const atendidos = [];
let minuto = aMinutos(turnos[0].hora);
let consultorioLibre = minuto;
let siguiente = 0;

while (siguiente < turnos.length || recepcion.hayPacientes()) {
  while (siguiente < turnos.length && aMinutos(turnos[siguiente].hora) <= minuto) {
    recepcion.registrarLlegada(turnos[siguiente]); // primero registro las llegadas del minuto
    siguiente++;
  }

  if (minuto >= consultorioLibre && recepcion.hayPacientes()) {
    const turno = recepcion.llamarSiguiente();
    atendidos.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      hora: turno.hora,
      horaAtencion: aHora(minuto),
      espera: minuto - aMinutos(turno.hora),
    });
    consultorioLibre = minuto + DURACION; // el consultorio queda ocupado 20 minutos
  }

  minuto++;
}

function promedio(lista) {
  let suma = 0;
  for (let i = 0; i < lista.length; i++) {
    suma += lista[i].espera;
  }
  if (lista.length === 0) {
    return 0;
  }
  return suma / lista.length;
}

function numero(valor) {
  return valor.toFixed(2).replace(".", ",");
}

const urgencias = atendidos.filter((turno) => turno.tipo === "Urgencia");
const generales = atendidos.filter((turno) => turno.tipo === "General");

console.log("Atención de la mañana");
console.log("");
for (let i = 0; i < atendidos.length; i++) {
  const turno = atendidos[i];
  console.log(
    turno.mascota +
      " (" +
      turno.tipo +
      ") - llegó " +
      turno.hora +
      ", atendido " +
      turno.horaAtencion +
      ", esperó " +
      turno.espera +
      " minutos"
  );
}
console.log("");
console.log("Promedio de espera urgencias: " + numero(promedio(urgencias)) + " minutos");
console.log("Promedio de espera generales: " + numero(promedio(generales)) + " minutos");
