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
    nuevo.siguiente = actual.siguiente; // primero enlazar el nuevo con lo que sigue
    actual.siguiente = nuevo;           // luego enlazar el anterior con el nuevo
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
    if (actual === null) return null; // lista vacía o no existe
 
    if (anterior === null) {
      this.cabeza = actual.siguiente;   // eliminar la cabeza
    } else {
      anterior.siguiente = actual.siguiente; // intermedio o cola
    }
    if (actual === this.cola) this.cola = anterior; // si era la cola (null si quedó vacía)
 
    actual.siguiente = null;
    this.tamanio--;
    return actual.dato;
  }
 
  estaVacia() {
    return this.cabeza === null;
  }
 
  obtenerTamanio() {
    return this.tamanio;
  }
}
 
module.exports = ListaEnlazada;