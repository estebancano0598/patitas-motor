const assert = require('assert');
const ListaEnlazada = require('../src/ListaEnlazada');

function verificar(lista, esperado, etiqueta) {
    assert.deepStrictEqual(lista.aArreglo(), esperado, `${etiqueta}: orden de datos`);
    assert.strictEqual(lista.tamanio, esperado.length, `${etiqueta}: tamanio`);
    assert.strictEqual(lista.obtenerTamanio(), esperado.length, `${etiqueta}: obtenerTamanio`);
    assert.strictEqual(lista.estaVacia(), esperado.length === 0, `${etiqueta}: estaVacia`);

    let real = 0, ultimo = null, actual = lista.cabeza;
    while (actual !== null) { real++; ultimo = actual; actual = actual.siguiente; }
    assert.strictEqual(real, lista.tamanio, `${etiqueta}: nodos reales`);
    assert.strictEqual(lista.cola, ultimo, `${etiqueta}: cola es el último nodo`);
    if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
    } else {
    assert.strictEqual(lista.cola.siguiente, null, `${etiqueta}: cola.siguiente es null`);
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
    }
    console.log(`OK  ${etiqueta}:`, JSON.stringify(esperado));
}

let l;

l = new ListaEnlazada(); verificar(l, [], 'lista nueva');
l.agregarAlFinal('A'); verificar(l, ['A'], '1. final en vacía');
assert.strictEqual(l.cabeza, l.cola, 'cabeza y cola son el mismo nodo');

l.agregarAlFinal('B'); verificar(l, ['A', 'B'], '2. final con un nodo');

l.agregarAlFinal('C'); verificar(l, ['A', 'B', 'C'], '3. final con varios');

l = new ListaEnlazada();
l.agregarAlInicio('A'); verificar(l, ['A'], '4. inicio en vacía');
assert.strictEqual(l.cabeza, l.cola, 'cabeza y cola son el mismo nodo');

l.agregarAlInicio('B'); verificar(l, ['B', 'A'], '5. inicio con un nodo');

l.agregarAlInicio('C'); verificar(l, ['C', 'B', 'A'], '6. inicio con varios');

l.agregarAlFinal('Z'); verificar(l, ['C', 'B', 'A', 'Z'], 'mezcla inicio/final');
let suma = 0; new ListaEnlazada().recorrer(() => suma++);
assert.strictEqual(suma, 0, 'recorrer en vacía no llama el callback');

console.log('\nTodas las pruebas pasaron.');