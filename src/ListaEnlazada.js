const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }
 
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }
 
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }
 
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }
 
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }
 
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }
    if (actual === null) return false;
 
    const nuevo = new Nodo(dato);
    nuevo.siguiente = actual.siguiente; 
    actual.siguiente = nuevo;           
    if (actual === this.cola) this.cola = nuevo;
    this.tamanio++;
    return true;
  }
 

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }
    if (actual === null) return null; 
 
    if (anterior === null) {
      this.cabeza = actual.siguiente;   
    } else {
      anterior.siguiente = actual.siguiente; 
    }
    if (actual === this.cola) this.cola = anterior; 
 
    actual.siguiente = null;
    this.tamanio--;
    return actual.dato;
  }
 
  tamanioRecursivo() {
    const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
    return contar(this.cabeza);
  }
 
  costoTotalRecursivo() {
    const sumar = (nodo) => (nodo === null ? 0 : nodo.dato.costo + sumar(nodo.siguiente));
    return sumar(this.cabeza);
  }
 
  buscarRecursivo(condicion) {
    const buscar = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscar(nodo.siguiente);
    };
    return buscar(this.cabeza);
  }
 
  imprimirAlReves(salida = (d) => console.log(`${d.fecha} | ${d.motivo} | ${d.veterinario} | $${d.costo.toLocaleString('es-CO')}`)) {
    const imprimir = (nodo) => {
      if (nodo === null) return;
      imprimir(nodo.siguiente); 
      salida(nodo.dato);        
    };
    imprimir(this.cabeza);
  }
 
  // O(1)
  estaVacia() {
    return this.cabeza === null;
  }
 
  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }
}
 
module.exports = ListaEnlazada;