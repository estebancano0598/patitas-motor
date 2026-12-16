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

