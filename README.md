patitas-motor (v0.1)

Núcleo del nuevo sistema de historiales clínicos de Patitas, clínica veterinaria de Envigado (perros y gatos). Construido por Nodo Digital. Las estructuras de datos están implementadas desde cero, sin librerías.

Cómo ejecutarlo

Requiere Node.js. Desde la carpeta del proyecto:

node src/reporte.js           # reporte de historiales de Lola, Toby y Mía
node pruebas/nodos.js         # MiniReto 1: nodos enlazados a mano
node pruebas/lista.js         # MiniReto 2: inserción y recorrido
node pruebas/correcciones.js  # MiniReto 3: buscar, insertar y eliminar (casos borde)
Estructuras
src/Nodo.js: guarda una atención (dato) y la referencia al siguiente.
src/ListaEnlazada.js: lista con cabeza, cola y tamanio. Inserción al inicio y al final en O(1), recorrido, búsqueda, inserción después de un nodo y eliminación.
src/RegistroClinico.js: un Map que asocia cada mascota con su historial (una ListaEnlazada).
src/datos.js: carga los datos digitalizados.
src/reporte.js: imprime historiales, totales y última vacunación.

bitacora.md contiene los diagramas, casos borde, complejidades y la comparación lista enlazada vs. arreglo.