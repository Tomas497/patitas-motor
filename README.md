# patitas-motor

Motor de historiales clínicos para Patitas, una clínica veterinaria. La versión v0.2 integra la recepción: cola de turnos, prioridad para urgencias, historiales con listas enlazadas y deshacer y rehacer para corregir errores.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
```

`reporte.js` muestra el historial de Lola, Toby y Mía, con el número de atenciones, el costo total y la última vacunación de cada una. `simulacion.js` simula la mañana del sábado: registra las llegadas, atiende primero las urgencias, guarda cada atención en el historial de la mascota a través del Editor, corrige con deshacer un error de la recepcionista y muestra el reporte de atención y los historiales actualizados. Al final comprueba que llamar al siguiente con la sala vacía no falle. Las pruebas revisan los nodos, la lista enlazada, la cola de turnos y el editor. La prueba de la cola además compara su tiempo con un arreglo usando `push` y `shift`, y la del editor muestra el estado de las pilas de deshacer y rehacer.

## Qué incluye la v0.2

- Cola de turnos y cola de urgencias con prioridad.
- Pila de deshacer y rehacer.
- Simulación de la mañana con reporte de atención y corrección de un error.
- Validación para llamar al siguiente cuando la sala está vacía.
- Historiales actualizados de las mascotas atendidas.

## Estructura

- `src/Nodo.js`: la clase Nodo, con las propiedades dato y siguiente.
- `src/ListaEnlazada.js`: la lista enlazada, con cabeza, cola, tamaño, agregar, buscar, insertar y eliminar.
- `src/Cola.js`: la cola FIFO de turnos, con frente, final y tamaño.
- `src/Pila.js`: la pila LIFO, con tope y tamaño.
- `src/Recepcion.js`: las dos colas de la recepción, urgencias y generales, con la prioridad de atención.
- `src/Editor.js`: deshacer y rehacer sobre los registros, con dos pilas.
- `src/RegistroClinico.js`: el registro de una mascota, con su lista de atenciones, el costo total y la última vacunación.
- `src/reporte.js`: carga los datos de las tres mascotas y muestra el reporte.
- `src/simulacion.js`: simula la mañana del sábado, integra la recepción, el editor y los historiales, y muestra el reporte y los historiales actualizados.
- `pruebas/nodos.js`: crea tres nodos, los enlaza y los recorre.
- `pruebas/lista.js`: prueba la lista al agregar, buscar, insertar y eliminar.
- `pruebas/cola.js`: prueba la cola con cinco turnos y mide su tiempo contra un arreglo.
- `pruebas/editor.js`: prueba la pila y la secuencia de deshacer y rehacer.
- `bitacora.md`: diagramas, pruebas y explicaciones.
