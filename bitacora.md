# bitacora de patitas motor

Aqui voy anotando lo que planeo, lo que pruebo y lo que decido.

## minireto 1: el nodo y el recorrido manual

### que hice

- cree `src/Nodo.js` con la clase Nodo. cada nodo tiene un dato (la atencion) y un siguiente que empieza en null
- en `pruebas/nodos.js` cree tres nodos con las atenciones de Lola y los enlace a mano en orden cronologico
- guarde una referencia al primero en una variable llamada cabeza
- recorra la cadena con un ciclo while y calcule el costo total con otro recorrido

### diagrama de nodos y flechas

```
cabeza
  |
  v
[vacunacion 02/02 $85.000] -> [control 15/03 $40.000] -> [limpieza 20/05 $150.000] -> null
```

el nodo de vacunacion apunta al de control, el de control apunta al de limpieza y el de limpieza apunta a null. null es la senal de que se acabo la cadena.

### que pasa si pierdo un enlace

para probarlo asigne null al siguiente del primer nodo. el diagrama queda asi:

```
cabeza
  |
  v
[vacunacion 02/02 $85.000] -> null

[control 15/03 $40.000] -> [limpieza 20/05 $150.000] -> null
```

el recorrido empieza en cabeza, imprime la vacunacion y despues hace actual = actual.siguiente. como ese siguiente ahora es null, el while termina. solo se ve la primera atencion y el costo total daria $85.000, no $275.000. los otros dos nodos siguen existiendo en memoria, pero ya no se llega a ellos desde cabeza. por eso la directora dice que si alguien saca una hoja ya no se sabe que paso despues: la cadena quedo cortada.

### pruebas

corri `node pruebas/nodos.js` y salieron las tres atenciones en orden y el costo total de $275.000. despues de perder el enlace solo salio la vacunacion, como esperaba.
