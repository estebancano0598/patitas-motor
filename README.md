patitas-motor (v0.2)

Núcleo del nuevo sistema de Patitas, clínica veterinaria de Envigado (perros y gatos). Construido por Nodo Digital. Las estructuras de datos están implementadas desde cero, sin librerías.

Funcionalidades
Historiales clínicos (v0.1): una lista enlazada por mascota, con inserción, búsqueda y eliminación.
Sala de espera (v0.2): cola de turnos y cola de urgencias; las urgencias se atienden primero y, dentro de cada tipo, por orden de llegada.
Deshacer y rehacer (v0.2): la recepcionista puede revertir sus registros con dos pilas.
Simulación de una mañana (v0.2): llegadas, atención con prioridad, registro en historiales, corrección de un error con deshacer y reporte con tiempos de espera.
Cómo ejecutarlo

Requiere Node.js. Desde la carpeta del proyecto:

node src/simulacion.js         # simulación completa de la mañana (v0.2)
node src/reporte.js            # reporte de historiales de Lola, Toby y Mía (v0.1)

Pruebas:

node pruebas/nodos.js          # nodos enlazados a mano
node pruebas/lista.js          # ListaEnlazada: inserción y recorrido
node pruebas/correcciones.js   # buscar, insertar en medio y eliminar (casos borde)
node pruebas/cola.js           # Cola FIFO
node pruebas/comparacion.js    # Cola vs. arreglo con 100.000 turnos
node pruebas/simulacion.js     # Recepcion y simulación vs. cálculo manual
node pruebas/pila.js           # Pila LIFO
node pruebas/editor.js         # deshacer y rehacer (secuencia de 8 pasos)
node pruebas/integracion.js    # mañana completa integrada
Estructuras
Archivo	Qué es
src/Nodo.js	Pieza básica: un dato y la referencia al siguiente
src/ListaEnlazada.js	Lista con cabeza, cola y tamanio (historial de cada mascota)
src/RegistroClinico.js	Map de mascota a su historial (ListaEnlazada)
src/Cola.js	Cola FIFO con nodos (turnos de espera)
src/Pila.js	Pila LIFO con nodos (acciones para deshacer y rehacer)
src/Recepcion.js	Dos colas: urgencias y generales
src/Editor.js	Envuelve al registro y permite deshacer y rehacer
src/datos.js	Carga los historiales digitalizados
src/reporte.js	Reporte de historiales (v0.1)
src/simulacion.js	Simulación de la mañana (v0.2)

bitacora.md contiene los diagramas, trazas, cálculos manuales, complejidades y comparaciones.