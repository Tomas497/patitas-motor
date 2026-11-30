# patitas-motor

Motor de historiales clínicos para Patitas, una clínica veterinaria. El historial de una mascota se guarda como una lista enlazada de atenciones, donde cada nodo apunta al siguiente.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
```

`reporte.js` muestra el historial de Lola, Toby y Mía, con el número de atenciones, el costo total y la última vacunación de cada una. Las dos pruebas revisan los nodos y la lista enlazada.

## Estructura

- `src/Nodo.js`: la clase Nodo, con las propiedades dato y siguiente.
- `src/ListaEnlazada.js`: la lista enlazada, con cabeza, cola, tamaño, agregar, buscar, insertar y eliminar.
- `src/RegistroClinico.js`: el registro de una mascota, con su lista de atenciones, el costo total y la última vacunación.
- `src/reporte.js`: carga los datos de las tres mascotas y muestra el reporte.
- `pruebas/nodos.js`: crea tres nodos, los enlaza y los recorre.
- `pruebas/lista.js`: prueba la lista al agregar, buscar, insertar y eliminar.
- `bitacora.md`: diagramas, pruebas y explicaciones.
