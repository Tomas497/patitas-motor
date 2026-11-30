# patitas-motor

Motor de historiales clínicos para Patitas, una clínica veterinaria. El historial de una mascota se guarda como una lista enlazada de atenciones, donde cada nodo apunta al siguiente.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
```

El primero imprime las tres atenciones de Lola en orden y el costo total del historial. El segundo prueba la lista enlazada: agregar al inicio y al final, buscar, insertar después de un nodo y eliminar.

## Estructura

- `src/Nodo.js`: la clase Nodo, con las propiedades dato y siguiente.
- `src/ListaEnlazada.js`: la lista enlazada, con cabeza, cola, tamaño, agregar, buscar, insertar y eliminar.
- `pruebas/nodos.js`: crea tres nodos, los enlaza y los recorre.
- `pruebas/lista.js`: prueba la lista al agregar, buscar, insertar y eliminar.
- `bitacora.md`: diagramas, pruebas y explicaciones.
