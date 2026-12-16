Bitácora – patitas-motor
MiniReto 1: el nodo
Diagrama de nodos y flechas (historial de Lola)
 cabeza
   │
   ▼
┌──────────────────────┬───┐    ┌──────────────────────┬───┐    ┌──────────────────────┬──────┐
│ 02/02 Vacunación     │ ──┼───►│ 15/03 Control peso   │ ──┼───►│ 20/05 Limpieza dental│ null │
│ Dra. Ríos  $85.000   │   │    │ Dr. Gómez  $40.000   │   │    │ Dra. Ríos  $150.000  │      │
└──────────────────────┴───┘    └──────────────────────┴───┘    └──────────────────────┴──────┘
        dato      siguiente            dato      siguiente             dato         siguiente

El recorrido empieza en cabeza y avanza con actual = actual.siguiente hasta que actual === null.

Enlace perdido a propósito

Asigné cabeza.siguiente = null:

 cabeza
   │
   ▼
┌──────────────────┬──────┐      ┌────────────┬───┐   ┌────────────┬──────┐
│ 02/02 Vacunación │ null │      │ Control    │ ─►│───│ Limpieza   │ null │   (nadie apunta aquí)
└──────────────────┴──────┘      └────────────┴───┘   └────────────┴──────┘

Qué ocurre: el recorrido imprime solo la vacunación y el costo total baja a $85.000.

Por qué: el ciclo while (actual !== null) solo puede llegar a los nodos siguiendo flechas desde cabeza. Al cortar la primera flecha, el control y la limpieza siguen existiendo en memoria (mientras alguna variable los referencie), pero ya no son alcanzables desde la cabeza. Si ninguna variable los referenciara, JavaScript los borraría de la memoria y la información se perdería para siempre. Es exactamente lo que le pasa a Patitas cuando alguien saca una hoja de la carpeta: sin el enlace no se sabe qué pasó después. Por eso, al insertar o eliminar, el orden de las asignaciones de siguiente es crítico.


MiniReto 2: la lista enlazada
Dibujos previos: qué referencias cambian

Notación: cabeza → [A|•]→[B|•]→null, cola apunta al último nodo.

agregarAlFinal(X)

Lista vacía (cabeza = null, cola = null):
antes:    cabeza → null      cola → null
después:  cabeza → [X|null]  cola → [X|null]      (mismo nodo)
cambian: cabeza, cola
Lista con un nodo (A):
antes:    cabeza → [A|null]  cola → [A]
después:  cabeza → [A|•]→[X|null]   cola → [X]
cambian: A.siguiente (= X), cola      (cabeza NO cambia)
Lista con varios nodos (A, B, C):
antes:    cabeza → [A]→[B]→[C|null]   cola → [C]
después:  cabeza → [A]→[B]→[C|•]→[X|null]   cola → [X]
cambian: C.siguiente (= X), cola

agregarAlInicio(X)

Lista vacía: igual que al final; cabeza y cola apuntan a X.
Lista con un nodo (A):
antes:    cabeza → [A|null]  cola → [A]
después:  cabeza → [X|•]→[A|null]   cola → [A]
cambian: X.siguiente (= A), cabeza      (cola NO cambia)
Lista con varios nodos (A, B, C):
después:  cabeza → [X|•]→[A]→[B]→[C|null]   cola → [C]
cambian: X.siguiente (= cabeza anterior), cabeza

Regla importante en el inicio: primero nuevo.siguiente = cabeza y después cabeza = nuevo; al revés se pierde la lista.

Complejidad
Método	Complejidad	Por qué
agregarAlFinal	O(1)	usa cola, sin ciclo
agregarAlInicio	O(1)	usa cabeza, sin ciclo
recorrer(callback)	O(n)	visita cada nodo una vez
aArreglo	O(n)	usa recorrer
estaVacia	O(1)	compara cabeza con null
obtenerTamanio	O(1)	lee el contador tamanio


MiniReto 3: corregir el historial

Se recorre con dos referencias: anterior (nodo previo) y actual (nodo candidato).

Dibujos previos: eliminar

Caso 1 – eliminar la cabeza (A): no hay anterior (es null).

antes:    cabeza → [A]→[B]→[C|null]   cola → [C]
después:  cabeza → [B]→[C|null]       cola → [C]
cambia: cabeza = A.siguiente           (cola no cambia)

Caso 2 – eliminar un nodo intermedio (B):

antes:    [A]→[B]→[C]
          anterior=A, actual=B
después:  [A]→[C]       (A.siguiente = B.siguiente)
cambia: A.siguiente     (cabeza y cola no cambian)

Caso 3 – eliminar la cola (C):

antes:    cabeza → [A]→[B]→[C|null]   cola → [C]
          anterior=B, actual=C
después:  cabeza → [A]→[B|null]       cola → [B]
cambian: B.siguiente = null, cola = anterior

Casos especiales: lista vacía → no hay nada que eliminar, devuelve null. Único nodo → es cabeza y cola a la vez: cabeza = null y cola = anterior (null).

Insertar después de un nodo
antes:    [A]→[C]                 (insertar B después de A)
paso 1:   B.siguiente = A.siguiente   (B → C)
paso 2:   A.siguiente = B             (A → B)
después:  [A]→[B]→[C]

Si A era la cola, además cola = B. El orden importa: si se hace A.siguiente = B primero, se pierde la referencia a C.

Complejidad
Método	Complejidad	Por qué
buscar	O(n)	en el peor caso recorre toda la lista
insertarDespuesDe	O(n)	buscar el nodo es O(n); el enlace en sí es O(1)
eliminar	O(n)	buscar el nodo con su anterior es O(n); el desenlace es O(1)
¿Por qué eliminar la cola exige recorrer la lista?

En una lista simplemente enlazada cada nodo solo conoce al siguiente, nunca al anterior. Para eliminar la cola hay que hacer que el penúltimo nodo apunte a null y que cola apunte a él, pero cola no sabe quién es su anterior. La única forma de encontrarlo es partir de la cabeza y avanzar hasta el nodo cuyo siguiente es la cola: O(n). Con una lista doblemente enlazada (cada nodo con anterior) sería O(1).


MiniReto 4: Patitas v0.1

RegistroClinico usa composición: un Map (nombre de mascota → ListaEnlazada). registrarAtencion crea el historial si no existe y agrega al final en O(1).

Lista enlazada vs. arreglo

n = número de elementos. Lista con cabeza y cola; arreglo de JavaScript.

Operación	Lista enlazada	Arreglo	Comentario
Agregar al final	O(1)	O(1) amortizado	la lista usa cola; el arreglo a veces debe crecer y copiar
Agregar al inicio	O(1)	O(n)	el arreglo desplaza todos los elementos (unshift)
Acceder a la atención número k	O(n)	O(1)	la lista debe avanzar k nodos; el arreglo salta por índice
Buscar	O(n)	O(n)	ambos recorren en el peor caso
Eliminar la primera	O(1)	O(n)	la lista solo mueve cabeza; el arreglo desplaza todo (shift)

Nota: "eliminar la primera atención" (la cabeza) es O(1) en la lista. En cambio, eliminar(condicion), que busca primero, es O(n).

Conclusión: la lista gana donde se inserta o se quita en los extremos (agregar atenciones nuevas, digitalizar las antiguas); el arreglo gana en acceso directo por posición. Un historial clínico crece sobre todo por el final y se lee de principio a fin, por eso la lista encaja bien.

Limitación conocida

buscarVacunacion usa buscar, que devuelve la primera coincidencia. Con la lista en orden cronológico, eso es la vacunación más antigua; hoy coincide con la última porque cada mascota tiene una sola. Si hubiera varias, habría que quedarse con la última coincidencia al recorrer.