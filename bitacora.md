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

## minireto 3: buscar, insertar y eliminar

### que hice

- agregue buscar, que recorre desde la cabeza y devuelve el primer dato que cumple la condicion, o null si no encuentra nada
- agregue insertarDespuesDe, que busca el primer nodo que cumple la condicion y mete el nodo nuevo justo despues
- si el nodo encontrado era la cola, la cola pasa a ser el nodo nuevo
- agregue eliminar, que busca el primer nodo que cumple la condicion, lo saca de la cadena y devuelve su dato
- si elimino la cabeza, la cabeza pasa a ser el siguiente
- si elimino la cola, la cola pasa a ser el nodo anterior
- si elimino el unico nodo, cabeza y cola quedan en null
- si la condicion no se cumple en ningun nodo, no toco la lista

### dibujos antes de programar

insertar despues de la cabeza:

```
antes:   cabeza -> [A] -> [B] -> [C] -> null
despues: cabeza -> [A] -> [X] -> [B] -> [C] -> null
```

insertar despues del medio:

```
antes:   cabeza -> [A] -> [B] -> [C] -> null
despues: cabeza -> [A] -> [B] -> [X] -> [C] -> null
```

insertar despues de la cola:

```
antes:   cabeza -> [A] -> [B] -> null, cola -> [B]
despues: cabeza -> [A] -> [B] -> [X] -> null, cola -> [X]
```

insertar despues del unico nodo:

```
antes:   cabeza -> [A] -> null, cola -> [A]
despues: cabeza -> [A] -> [X] -> null, cola -> [X]
```

eliminar la cabeza:

```
antes:   cabeza -> [A] -> [B] -> [C] -> null
despues: cabeza -> [B] -> [C] -> null
```

eliminar el medio:

```
antes:   cabeza -> [A] -> [B] -> [C] -> null
despues: cabeza -> [A] -> [C] -> null
```

eliminar la cola:

```
antes:   cabeza -> [A] -> [B] -> [C] -> null, cola -> [C]
despues: cabeza -> [A] -> [B] -> null, cola -> [B]
```

eliminar el unico nodo:

```
antes:   cabeza -> [A] -> null, cola -> [A]
despues: cabeza -> null, cola -> null
```

### casos borde

- insertar en lista vacia: devuelve false y la lista sigue vacia
- insertar cuando la condicion no se cumple: devuelve false y la lista no cambia
- insertar despues de la cola: la cola se mueve al nodo nuevo
- insertar despues del unico nodo: el nodo nuevo pasa a ser la cola
- eliminar en lista vacia: devuelve null y la lista sigue vacia
- eliminar cuando la condicion no se cumple: devuelve null y la lista no cambia
- eliminar la cola: la cola nueva termina en null
- eliminar el unico nodo: cabeza y cola quedan en null y el tamanio vuelve a 0

### complejidad

- buscar: O(n) en tiempo, porque puede recorrer toda la lista; O(1) en memoria, porque solo guarda el nodo actual
- insertarDespuesDe: O(n) en tiempo por la busqueda; O(1) en memoria por el nodo nuevo
- eliminar: O(n) en tiempo por la busqueda; O(1) en memoria porque solo guarda actual y anterior

### pruebas

corri `node pruebas/lista.js` y pasaron los casos del minireto 2 y los del minireto 3. en insertar y eliminar revise el arreglo, el tamanio, la cabeza, la cola y que la cola termine en null. tambien confirme que borrar algo inexistente devuelve null y deja la lista igual.

### lo que cuido

- no dejo nodos inalcanzables: cuando elimino, el anterior apunta al siguiente del que sale, y si era la cabeza o la cola actualizo esa referencia
- el tamanio sube o baja solo cuando la operacion realmente cambia la lista
- si hay dos datos iguales, las tres funciones trabajan con el primero que encuentran

## minireto 4: el registro clinico y el reporte

### que hice

- cree `src/RegistroClinico.js` con la clase RegistroClinico. cada mascota tiene un nombre y una lista de atenciones
- agregarAtencion guarda la atencion al final, para respetar el orden en que llega
- obtenerHistorial devuelve las atenciones en un arreglo para poder imprimirlas
- contarAtenciones devuelve el tamanio de la lista, sin recorrerla
- costoTotal recorre una vez y suma el costo de cada atencion
- ultimaVacunacion usa buscar con el motivo "Vacunación anual", sin usar indices
- cree `src/reporte.js`, cargue las atenciones de Lola, Toby y Mía, y muestre el historial, el numero de atenciones y el costo total de cada una

### datos que cargue

- Lola: vacunacion anual 85.000, control de peso 40.000, limpieza dental 150.000. total 275.000
- Toby: consulta por cojera 60.000, radiografia de pata 120.000, vacunacion anual 85.000. total 265.000
- Mía: esterilizacion 280.000, control posquirurgico 0. total 280.000

### salida del reporte

```
Historial de Lola
02/02 - Vacunación anual - Dra. Ríos - $85.000
15/03 - Control de peso - Dr. Gómez - $40.000
20/05 - Limpieza dental - Dra. Ríos - $150.000
Atenciones: 3
Costo total: $275.000
Ultima vacunacion: 02/02 - Vacunación anual - Dra. Ríos

Historial de Toby
10/01 - Consulta por cojera - Dr. Gómez - $60.000
12/01 - Radiografía de pata - Dr. Gómez - $120.000
05/04 - Vacunación anual - Dra. Ríos - $85.000
Atenciones: 3
Costo total: $265.000
Ultima vacunacion: 05/04 - Vacunación anual - Dra. Ríos

Historial de Mía
18/02 - Esterilización - Dra. Ríos - $280.000
25/02 - Control posquirúrgico - Dra. Ríos - $0
Atenciones: 2
Costo total: $280.000
Ultima vacunacion: sin registro

Resumen
Lola: 3 atenciones, $275.000
Toby: 3 atenciones, $265.000
Mía: 2 atenciones, $280.000
```

### por que uso buscar para la ultima vacunacion

con estos datos cada mascota tiene una sola vacunacion, asi que buscar devuelve esa. Mía no tiene ninguna y el reporte muestra "sin registro". si una mascota tuviera varias vacunaciones, buscar devolveria la primera y habria que recorrer la lista al reves o guardar la fecha.

### comparacion entre lista enlazada y arreglo

| operacion | lista enlazada | arreglo |
| --- | --- | --- |
| agregar al final | O(1), porque uso la cola | O(1) amortizado, porque push agrega al final |
| agregar al inicio | O(1), porque muevo la cabeza | O(n), porque hay que correr todos los elementos |
| acceder a la atencion numero k | O(k), porque recorro desde la cabeza | O(1), porque voy directo al indice |
| buscar | O(n), porque recorro hasta encontrarla | O(n), porque recorro hasta encontrarla |
| eliminar la primera | O(1), porque muevo la cabeza | O(n), porque hay que correr los demas |

la lista gana cuando agrego en los extremos o elimino la primera, porque no mueve el resto. el arreglo gana cuando necesito la atencion numero k, porque llega directo. para buscar los dos cuestan lo mismo. en el registro las atenciones se agregan al final y se leen en orden, entonces la lista encaja bien. si el veterinario preguntara mucho por "la atencion numero 3", el arreglo seria mejor.

### pruebas

corri `node src/reporte.js` y salieron los tres historiales en orden, con 3, 3 y 2 atenciones y totales de 275.000, 265.000 y 280.000. Mía mostro "sin registro" en la vacunacion. tambien corri `node pruebas/nodos.js` y `node pruebas/lista.js` para confirmar que lo anterior sigue bien.

## minireto 5: la cola de turnos

### dibujo de la cola

```
cola vacia:
frente -> null
final  -> null
tamanio = 0

encolo a Lola:
frente -> [Lola] -> null
final  -> [Lola]
tamanio = 1

encolo a Toby:
frente -> [Lola] -> [Toby] -> null
final  -> [Toby]
tamanio = 2

encolo a Mía:
frente -> [Lola] -> [Toby] -> [Mía] -> null
final  -> [Mía]
tamanio = 3

desencolo una vez, sale Lola:
frente -> [Toby] -> [Mía] -> null
final  -> [Mía]
tamanio = 2
```

si desencolo las dos que quedan, frente y final vuelven a null. eso es lo que pide el reto: la cola vacia tiene que quedar en un estado valido.

### que hice

- cree `src/Cola.js` con la clase Cola, que guarda frente, final y cantidad
- encolar mete el nodo nuevo despues del final y mueve el final, sin recorrer nada
- desencolar saca el nodo del frente y mueve el frente al siguiente, sin recorrer nada
- si la cola queda vacia, el final vuelve a null
- verFrente mira el dato del frente sin sacarlo
- estaVacia y tamanio responden sin recorrer
- en `pruebas/cola.js` probe cinco turnos con mascota, tutor, horaLlegada y motivo

### por que es FIFO

el primero que llega queda en el frente y el ultimo en el final. encolar siempre agrega al final y desencolar siempre saca del frente. por eso los turnos salen en el mismo orden en que llegaron.

### comparacion con un arreglo usando push y shift

tiempos de una corrida con 100.000 turnos:

| operacion | cola con nodos | arreglo con push y shift |
| --- | --- | --- |
| encolar 100.000 turnos | 4,344 ms | 2,464 ms |
| desencolar 100.000 turnos | 5,84 ms | 670,782 ms |

desencolar con el arreglo tardo unas 115 veces mas que con la cola.

### complejidad

| operacion | cola con nodos | arreglo |
| --- | --- | --- |
| encolar | O(1) | O(1) amortizado |
| desencolar | O(1) | O(n) |
| verFrente | O(1) | O(1) |
| estaVacia | O(1) | O(1) |
| tamanio | O(1) | O(1) |
| memoria | O(n) | O(n) |

### por que cambia el desencolar

el arreglo guarda los elementos seguidos en memoria. cuando hago shift, el primero sale y todos los demas se corren una posicion a la izquierda. con 100.000 turnos eso se repite muchas veces y el trabajo crece al cuadrado. la cola con nodos no mueve nada: solo cambia la referencia de frente al nodo siguiente. por eso desencolar es O(1).

encolar es O(1) en las dos. en el arreglo, push agrega al final y a veces tiene que ampliar el arreglo, pero eso se reparte y queda amortizado O(1). en la cola, encolar solo engancha el nodo nuevo despues del final. la diferencia de tiempo en encolar (2,464 ms contra 4,344 ms) es por el costo de crear un nodo por turno, no por la complejidad.

### ciclos

encolar y desencolar no tienen ciclos. solo tocan frente, final, cantidad y el siguiente del nodo. ninguna de las dos operaciones recorre la cola.

### pruebas

corri `node pruebas/cola.js` y todos los casos dieron ok. los cinco turnos salieron en el orden en que llegaron, el tamanio bajo uno por uno, desencolar en una cola vacia devolvio null y al final frente y final quedaron en null. despues de las pruebas corre la medicion de 100.000 turnos con la cola y con el arreglo.

## minireto 6: dos colas con prioridad

### cálculo a mano antes de programar

la regla es: primero las urgencias, y dentro de cada tipo el orden de llegada. cada atención dura 20 minutos y hay un solo consultorio. solo se atiende a quien ya llegó.

paso a paso:

- a las 8:00 llega Toby (general). no hay urgencias esperando, así que se atiende de una hasta las 8:20.
- mientras Toby está en el consultorio llegan Max (8:05), Luna (8:10) y Simón (8:20).
- a las 8:20 termina Toby. hay una urgencia esperando, Luna, así que pasa Luna aunque Max llegó antes. Luna se atiende de 8:20 a 8:40.
- a las 8:25 llega Kira y a las 8:40 llega Nala. a las 8:40 termina Luna y hay otra urgencia, Kira, así que pasa Kira de 8:40 a 9:00.
- a las 9:00 llega Rocky justo cuando termina Kira. Rocky ya llegó, así que pasa él de 9:00 a 9:20.
- a las 9:20 ya no hay urgencias. pasan los generales en orden: Max de 9:20 a 9:40, Simón de 9:40 a 10:00 y Nala de 10:00 a 10:20.

| mascota | tipo | llega | atención | espera |
| --- | --- | --- | --- | --- |
| Toby | General | 8:00 | 8:00 | 0 |
| Luna | Urgencia | 8:10 | 8:20 | 10 |
| Kira | Urgencia | 8:25 | 8:40 | 15 |
| Rocky | Urgencia | 9:00 | 9:00 | 0 |
| Max | General | 8:05 | 9:20 | 75 |
| Simón | General | 8:20 | 9:40 | 80 |
| Nala | General | 8:40 | 10:00 | 80 |

promedios a mano:

- urgencias: (10 + 15 + 0) / 3 = 8,33 minutos
- generales: (0 + 75 + 80 + 80) / 4 = 58,75 minutos

### qué hice

- creé `src/Recepcion.js` con dos colas: urgencias y generales.
- registrarLlegada mira el tipo del turno y lo encola en la cola que corresponde.
- llamarSiguiente saca primero de urgencias y solo si está vacía saca de generales.
- agregué hayPacientes para saber si queda alguien esperando.
- creé `src/simulacion.js`, que recorre la mañana minuto a minuto.
- en cada minuto primero registro las llegadas y después, si el consultorio está libre, llamo al siguiente.
- guardo la hora de atención y los minutos de espera de cada mascota.
- al final calculo el promedio de urgencias y el de generales.

### resultado del programa

```
Atención de la mañana

Toby (General) - llegó 8:00, atendido 8:00, esperó 0 minutos
Luna (Urgencia) - llegó 8:10, atendido 8:20, esperó 10 minutos
Kira (Urgencia) - llegó 8:25, atendido 8:40, esperó 15 minutos
Rocky (Urgencia) - llegó 9:00, atendido 9:00, esperó 0 minutos
Max (General) - llegó 8:05, atendido 9:20, esperó 75 minutos
Simón (General) - llegó 8:20, atendido 9:40, esperó 80 minutos
Nala (General) - llegó 8:40, atendido 10:00, esperó 80 minutos

Promedio de espera urgencias: 8,33 minutos
Promedio de espera generales: 58,75 minutos
```

### comparación con el cálculo manual

el orden y las horas coinciden con la tabla. los promedios también: 8,33 y 58,75. no hubo diferencias.

el punto delicado era Rocky, que llega a las 9:00 justo cuando termina Kira. si la simulación revisara el consultorio antes de registrar las llegadas de ese minuto, Rocky quedaría esperando hasta las 9:20 y todo lo demás se correría. por eso el programa registra primero las llegadas y después llama al siguiente. lo probé y Rocky entra a las 9:00.

### por qué se respeta la prioridad

llamarSiguiente siempre mira urgencias antes que generales. por eso Max, que llegó a las 8:05, espera hasta las 9:20 aunque haya llegado antes que Luna y Kira. entre urgencias se respeta la llegada porque la cola es FIFO, y entre generales pasa lo mismo.

### pruebas

corrí `node src/simulacion.js` y comparé la salida con la tabla. también revisé que nadie fuera atendido antes de su hora, que ninguna general pasara mientras hubiera una urgencia esperando y que el orden dentro de cada tipo fuera el de llegada. las tres cosas se cumplen.

## minireto 7: deshacer y rehacer con dos pilas

### pila con nodos o con arreglo

elegí nodos, reutilizando la clase Nodo. con nodos, apilar y desapilar solo cambian la referencia del tope: no hay que mover elementos ni ampliar un arreglo. un arreglo con push y pop también es O(1), pero push puede tener que ampliar el arreglo de vez en cuando (amortizado O(1)). con nodos el costo es constante siempre y además queda igual al resto del proyecto, que ya usa nodos.

### cómo funciona

- la pila de deshacer guarda cada acción nueva.
- la pila de rehacer guarda las acciones que se deshicieron.
- deshacer saca la última acción de la pila de deshacer, la revierte y la pasa a la de rehacer.
- rehacer saca la última de rehacer, la vuelve a aplicar y la pasa a deshacer.
- cualquier acción nueva vacía la pila de rehacer, porque ya no se puede rehacer lo anterior.

### qué guarda cada acción

- agregar: guarda la mascota y la atención. para revertir, saca esa misma atención de la lista.
- eliminar: guarda la mascota, la atención y la atención que iba antes. para revertir, si no había anterior la pone al inicio; si había, la inserta después de esa atención. así vuelve exactamente a su puesto.

### traza de los ocho pasos

| paso | acción | historial | pila deshacer (tope primero) | pila rehacer (tope primero) |
| --- | --- | --- | --- | --- |
| 1 | agregar A | A | agregar A | vacía |
| 2 | agregar B | A, B | agregar B, agregar A | vacía |
| 3 | eliminar A | B | eliminar A, agregar B, agregar A | vacía |
| 4 | deshacer | A, B | agregar B, agregar A | eliminar A |
| 5 | deshacer | A | agregar A | agregar B, eliminar A |
| 6 | rehacer | A, B | agregar B, agregar A | eliminar A |
| 7 | agregar C | A, B, C | agregar C, agregar B, agregar A | vacía |
| 8 | rehacer | A, B, C | agregar C, agregar B, agregar A | vacía |

el paso 8 no hace nada porque la pila de rehacer quedó vacía cuando agregué C. eso es justo la regla del editor: después de una acción nueva ya no se puede rehacer lo anterior.

### por qué deshacer devuelve exactamente lo mismo

cuando eliminé A, A era la primera atención, así que su anterior era null. al deshacer, la puse otra vez al inicio y el historial volvió a A, B. si A hubiera estado en el medio, la habría insertado después de la atención anterior. por eso la acción guarda el anterior.

### complejidad

- Pila: apilar, desapilar, verTope, estaVacia y tamanio son O(1). solo tocan el tope y el contador.
- Editor: agregar es O(1); eliminar busca la atención y por eso es O(n); deshacer y rehacer usan las operaciones de la lista, que en el peor caso recorren la lista.

### pruebas

corrí `node pruebas/editor.js` y todos los casos dieron ok. la traza del programa coincide con la tabla. también probé deshacer y rehacer con las pilas vacías: los dos devuelven null y no dan error. eliminar algo que no existe también devuelve null.

## minireto 8: integración y versión v0.2

### qué hice

- extendí `src/simulacion.js` para que cada atención terminada se guarde en el historial de la mascota a través del Editor.
- el Editor envuelve los registros de todas las mascotas, así que la simulación ya no crea historiales a mano.
- simulé el error de la recepcionista con la primera atención: la guardé en Max, detecté el error y la deshice.
- después de deshacer registré la atención correcta en Toby.
- agregué la validación de seguridad en `Recepcion.llamarSiguiente`: si la sala está vacía, avisa y devuelve null.
- al final de la mañana el programa muestra el reporte de atención y los historiales actualizados.
- agregué la tabla de estructuras con su principio, su uso en Patitas y sus complejidades.

### error y corrección

la primera atención es la de Toby a las 8:00. cuando termina, el programa la guarda por error en el historial de Max. después llama a deshacer, y la atención sale de Max. por último la registra en Toby.

como la corrección es una acción nueva, la pila de rehacer queda vacía. eso muestra la misma regla del editor del minireto 7: después de una acción nueva ya no se puede rehacer lo anterior.

al final Max tiene solo su propia atención, la de las 9:20, y Toby tiene la suya. los historiales quedan con una atención cada uno y en total son siete.

### salida de la simulación

```
Simulación de la mañana del sábado

Error de la recepcionista: la atención de Toby quedó en el historial de Max
Corrección: deshago el error y registro la atención en Toby

Atención de la mañana

Toby (General) - llegó 8:00, atendido 8:00, esperó 0 minutos
Luna (Urgencia) - llegó 8:10, atendido 8:20, esperó 10 minutos
Kira (Urgencia) - llegó 8:25, atendido 8:40, esperó 15 minutos
Rocky (Urgencia) - llegó 9:00, atendido 9:00, esperó 0 minutos
Max (General) - llegó 8:05, atendido 9:20, esperó 75 minutos
Simón (General) - llegó 8:20, atendido 9:40, esperó 80 minutos
Nala (General) - llegó 8:40, atendido 10:00, esperó 80 minutos

Promedio de espera urgencias: 8,33 minutos
Promedio de espera generales: 58,75 minutos

Historiales de la mañana
Toby:
  8:00 - Control de vacunas (General)
Luna:
  8:20 - Intoxicación (Urgencia)
Kira:
  8:40 - Herida en pata (Urgencia)
Rocky:
  9:00 - Dificultad para respirar (Urgencia)
Max:
  9:20 - Revisión de piel (General)
Simón:
  9:40 - Corte de uñas (General)
Nala:
  10:00 - Desparasitación (General)

Atenciones registradas en los historiales: 7

Prueba de seguridad: llamar al siguiente con la sala vacía
No hay pacientes en la sala de espera.
Resultado: null, sin errores
```

### validación de sala vacía

al final de la mañana llamo a `recepcion.llamarSiguiente()` con las dos colas vacías. el método muestra "No hay pacientes en la sala de espera.", devuelve null y el programa sigue sin errores.

### tabla de estructuras

| estructura | principio | uso en Patitas | complejidad |
| --- | --- | --- | --- |
| Nodo | unitario | guarda un dato y el enlace al siguiente | crear O(1); leer O(1) |
| ListaEnlazada | secuencial | historial de atenciones de cada mascota | agregar al final O(1); agregar al inicio O(1); buscar O(n); insertar después de O(n); eliminar O(n) |
| Cola | FIFO | sala de espera de turnos | encolar O(1); desencolar O(1); verFrente O(1) |
| Pila | LIFO | deshacer y rehacer | apilar O(1); desapilar O(1); verTope O(1) |
| RegistroClinico | secuencial | historial, total y última vacunación de una mascota | agregar O(1); contar O(1); costoTotal O(n); última vacunación O(n) |
| Recepcion | prioridad FIFO | elige urgencias antes que generales | registrarLlegada O(1); llamarSiguiente O(1); hayPacientes O(1) |
| Editor | LIFO con dos pilas | corrige errores de registro | agregar O(1); eliminar O(n); deshacer O(n); rehacer O(n) |

### pruebas

corrí `node src/simulacion.js` y la mañana completa terminó sin errores. las siete atenciones quedaron en los historiales correctos y el total dio 7. también corrí las pruebas anteriores y todas siguen pasando. la llamada con la sala vacía mostró el aviso y devolvió null.
