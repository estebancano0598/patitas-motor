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


Día 2 · Sesión 8: pilas y colas
MiniReto 5: la sala de espera (Cola)
Dibujo previo: frente y final

Notación: frente es por donde sale el turno, final es por donde entra.

Cola vacía:             frente → null          final → null

encolar(Lola):          frente → [Lola|null]   final → [Lola]       (mismo nodo)

encolar(Toby):          frente → [Lola|•]→[Toby|null]   final → [Toby]
                        cambian: final.siguiente (Lola.siguiente = Toby), final

encolar(Mía):           frente → [Lola]→[Toby]→[Mía|null]   final → [Mía]

desencolar() → Lola:    frente → [Toby]→[Mía|null]          final → [Mía]
                        cambia: frente = frente.siguiente    (final no cambia)

Caso borde: si al desencolar frente queda en null, la cola quedó vacía y también hay que poner final = null. Si se olvida, final apunta a un nodo que ya salió y el siguiente encolar lo enlaza a una cadena que nadie recorre.

Comparación: Cola de nodos vs. arreglo (push / shift)

Medición con node pruebas/comparacion.js (Node v22, 100.000 turnos, tres rondas; tiempos de la ronda 3, las otras fueron muy parecidas):

Operación (100.000 turnos)	Cola de nodos	Arreglo (push / shift)
Encolar todos	≈ 21 ms	≈ 9 ms
Desencolar todos	≈ 2 ms	≈ 767 ms

Los tiempos cambian de un computador a otro; lo que importa es la proporción. Corre el script en tu máquina y reemplaza estos valores por los tuyos.

Complejidad
Operación	Cola de nodos	Arreglo
encolar	O(1)	push: O(1) amortizado
desencolar	O(1)	shift: O(n)
verFrente	O(1)	O(1) (arr[0])
estaVacia	O(1)	O(1)
tamanio	O(1)	O(1)
Explicación de la diferencia
Desencolar: en la cola de nodos solo se mueve frente al siguiente nodo, sin importar cuántos turnos haya. shift() en un arreglo debe reubicar los n−1 elementos restantes una posición a la izquierda (el motor de JavaScript aplica algunos atajos con arreglos pequeños, pero con arreglos grandes el costo lineal se nota). Con 100.000 turnos la diferencia fue de unas 380 veces a favor de la cola.
Encolar: aquí el arreglo salió más rápido en la medición, aunque ambos son O(1). Cada encolar de la cola crea un objeto Nodo nuevo, y push solo escribe en un espacio ya reservado. Es un costo constante más grande, pero no crece con n.
Conclusión: para una sala de espera, donde se llama al siguiente constantemente, la cola de nodos evita el shift() costoso. Con pocos turnos (una clínica de barrio) cualquiera de las dos funciona; la cola de nodos es la que escala bien.

MiniReto 6: urgencias primero

Regla: urgencias antes que generales; dentro de cada tipo, orden de llegada. Un consultorio, 20 minutos por atención. Horas en minutos desde las 8:00 (8:00 = 0, 9:00 = 60).

Llegadas: Toby G 0 · Max G 5 · Luna U 10 · Simón G 20 · Kira U 25 · Nala G 40 · Rocky U 60.

Decisión sobre empates: si alguien llega justo en el minuto en que el consultorio se libera, cuenta como ya llegado (por eso Rocky, que llega a las 9:00 cuando se libera el consultorio, pasa antes que Max).

Cálculo manual (antes de programar)
Minuto	Consultorio libre	En espera (U = urgencias, G = generales)	Se llama a	Inicio	Termina
0 (8:00)	sí	G: Toby (solo ha llegado él)	Toby	8:00	8:20
20 (8:20)	sí	U: Luna · G: Max, Simón (llega justo a las 8:20)	Luna (urgencia)	8:20	8:40
40 (8:40)	sí	U: Kira · G: Max, Simón, Nala (llega a las 8:40)	Kira (urgencia)	8:40	9:00
60 (9:00)	sí	U: Rocky (llega a las 9:00) · G: Max, Simón, Nala	Rocky (urgencia)	9:00	9:20
80 (9:20)	sí	G: Max, Simón, Nala	Max	9:20	9:40
100 (9:40)	sí	G: Simón, Nala	Simón	9:40	10:00
120 (10:00)	sí	G: Nala	Nala	10:00	10:20

Estado de las colas (frente → final) justo antes de cada llamada:

8:00   urgencias: []              generales: [Toby]
8:20   urgencias: [Luna]          generales: [Max, Simón]
8:40   urgencias: [Kira]          generales: [Max, Simón, Nala]
9:00   urgencias: [Rocky]         generales: [Max, Simón, Nala]
9:20   urgencias: []              generales: [Max, Simón, Nala]
9:40   urgencias: []              generales: [Simón, Nala]
10:00  urgencias: []              generales: [Nala]
Resultado manual
Mascota	Tipo	Llegada	Atención	Espera
Toby	General	8:00	8:00	0
Luna	Urgencia	8:10	8:20	10
Kira	Urgencia	8:25	8:40	15
Rocky	Urgencia	9:00	9:00	0
Max	General	8:05	9:20	75
Simón	General	8:20	9:40	80
Nala	General	8:40	10:00	80
Promedio urgencias: (10 + 15 + 0) / 3 = 8,33 min
Promedio generales: (0 + 75 + 80 + 80) / 4 = 58,75 min
Comparación con el programa

node src/simulacion.js produjo el mismo orden, las mismas horas de atención, las mismas esperas y los mismos promedios. La prueba pruebas/simulacion.js lo verifica con assert. Esta vez no hubo diferencias entre el cálculo manual y el programa, así que no hay error que documentar.

Un punto donde sí habría diferencia: si el programa registrara las llegadas después de llamar (en vez de antes), Rocky (9:00) no estaría en la cola cuando se libera el consultorio, y se atendería a Max a las 9:00. Por eso el paso 1 del ciclo registra primero las llegadas hasta el instante actual y recién después llama al siguiente.

Observación

Los generales esperan casi 7 veces más que las urgencias (58,75 vs. 8,33 min). Es el costo de la política de prioridad: Max, Simón y Nala fueron adelantados por tres urgencias. Si siguen llegando urgencias sin pausa, las consultas generales podrían esperar indefinidamente (inanición).