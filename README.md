# patitas-motor

Motor de historiales clínicos para Patitas, una clínica veterinaria. El historial de una mascota se guarda como una lista enlazada de atenciones, donde cada nodo apunta al siguiente.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
```

`reporte.js` muestra el historial de Lola, Toby y Mía, con el número de atenciones, el costo total y la última vacunación de cada una. `simulacion.js` simula la mañana del sábado con dos colas, muestra la hora de llegada, la hora de atención y la espera de cada mascota, y calcula los promedios de urgencias y generales. Las pruebas revisan los nodos, la lista enlazada y la cola de turnos. La última además compara el tiempo de la cola con un arreglo usando `push` y `shift`.

## Estructura

- `src/Nodo.js`: la clase Nodo, con las propiedades dato y siguiente.
- `src/ListaEnlazada.js`: la lista enlazada, con cabeza, cola, tamaño, agregar, buscar, insertar y eliminar.
- `src/Cola.js`: la cola FIFO de turnos, con frente, final y tamaño.
- `src/Recepcion.js`: las dos colas de la recepción, urgencias y generales, con la prioridad de atención.
- `src/RegistroClinico.js`: el registro de una mascota, con su lista de atenciones, el costo total y la última vacunación.
- `src/reporte.js`: carga los datos de las tres mascotas y muestra el reporte.
- `src/simulacion.js`: simula la mañana del sábado y calcula los tiempos de espera.
- `pruebas/nodos.js`: crea tres nodos, los enlaza y los recorre.
- `pruebas/lista.js`: prueba la lista al agregar, buscar, insertar y eliminar.
- `pruebas/cola.js`: prueba la cola con cinco turnos y mide su tiempo contra un arreglo.
- `bitacora.md`: diagramas, pruebas y explicaciones.
