# patitas-motor

Motor de historiales clínicos para Patitas, una clínica veterinaria. En esta primera versión el historial de una mascota se representa como una cadena de nodos enlazados a mano.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node pruebas/nodos.js
```

Eso imprime las tres atenciones de Lola en orden y el costo total del historial.

## Estructura

- `src/Nodo.js`: la clase Nodo, con las propiedades dato y siguiente.
- `pruebas/nodos.js`: crea tres nodos, los enlaza y los recorre.
- `bitacora.md`: diagramas, pruebas y explicaciones.
