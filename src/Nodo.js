class Nodo {
    constructor(dato) {
    this.dato = dato;      // { fecha, motivo, veterinario, costo }
    this.siguiente = null; // null = no hay más nodos después de este
    }
}

module.exports = Nodo;