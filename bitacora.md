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

## minireto 2: el historial como lista enlazada

### que hice

- cree `src/ListaEnlazada.js` con la clase ListaEnlazada, que guarda la cabeza, la cola y el tamanio
- la lista empieza vacia: cabeza y cola en null y tamanio en 0
- agregarAlFinal engancha el nodo nuevo despues de la cola y mueve la cola
- agregarAlInicio engancha el nodo nuevo antes de la cabeza y mueve la cabeza
- recorrer recibe un callback y lo llama con el dato de cada nodo, avanzando con siguiente
- aArreglo usa recorrer para devolver los datos en orden
- estaVacia y obtenerTamanio me dicen el estado de la lista sin recorrerla

### dibujos antes de programar

agregar al final:

- lista vacia: cabeza y cola apuntan a null. el nodo nuevo queda como cabeza y como cola, y su siguiente es null
- lista con un nodo: la cola actual apunta al nodo nuevo, y la cola pasa a ser el nodo nuevo
- lista con varios nodos: igual que con un nodo, la cola actual apunta al nuevo y la cola se mueve

agregar al inicio:

- lista vacia: cabeza y cola apuntan al nodo nuevo
- lista con un nodo: el siguiente del nodo nuevo es la cabeza actual, y la cabeza pasa a ser el nodo nuevo
- lista con varios nodos: igual, el siguiente del nuevo es la cabeza actual y la cabeza se mueve

diagramas:

```
lista vacia, agregar al final
antes:   cabeza -> null, cola -> null, tamanio = 0
despues: cabeza -> [A] -> null, cola -> [A], tamanio = 1

lista vacia, agregar al inicio
antes:   cabeza -> null, cola -> null, tamanio = 0
despues: cabeza -> [A] -> null, cola -> [A], tamanio = 1

lista con un nodo, agregar al final
antes:   cabeza -> [A] -> null, cola -> [A], tamanio = 1
despues: cabeza -> [A] -> [B] -> null, cola -> [B], tamanio = 2

lista con un nodo, agregar al inicio
antes:   cabeza -> [A] -> null, cola -> [A], tamanio = 1
despues: cabeza -> [B] -> [A] -> null, cola -> [A], tamanio = 2

lista con varios nodos, agregar al final
antes:   cabeza -> [A] -> [B] -> null, cola -> [B], tamanio = 2
despues: cabeza -> [A] -> [B] -> [C] -> null, cola -> [C], tamanio = 3

lista con varios nodos, agregar al inicio
antes:   cabeza -> [A] -> [B] -> null, cola -> [B], tamanio = 2
despues: cabeza -> [C] -> [A] -> [B] -> null, cola -> [B], tamanio = 3
```

### complejidad

- agregarAlFinal: O(1), porque uso la cola y no recorro la lista
- agregarAlInicio: O(1), porque uso la cabeza y no recorro la lista
- recorrer: O(n), porque paso por cada nodo una sola vez
- aArreglo: O(n), porque recorro y guardo n datos
- estaVacia: O(1), porque solo miro si la cabeza es null
- obtenerTamanio: O(1), porque devuelvo el contador

### pruebas

corri `node pruebas/lista.js` y los seis casos dieron ok. despues de cada operacion revise que el arreglo, el tamanio, la cabeza y la cola fueran los correctos. cuando la lista tiene un solo nodo, cabeza y cola son el mismo nodo. la cola siempre termina con siguiente en null.

### por que guardo la cola

sin la cola, agregar al final tendria que recorrer toda la lista para llegar al ultimo nodo, y seria O(n). con la cola guardada, el nodo nuevo se engancha directo y queda O(1). la cabeza me sirve para agregar al inicio y para empezar cualquier recorrido.
