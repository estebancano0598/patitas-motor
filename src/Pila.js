const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }
 
  desapilar() {
    if (this.tope === null) return null;
    const saliente = this.tope;
    this.tope = saliente.siguiente;
    saliente.siguiente = null;
    this.cantidad--;
    return saliente.dato;
  }
 
  verTope() {
    return this.tope === null ? null : this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }
 
  tamanio() {
    return this.cantidad;
  }
 
  vaciar() {
    this.tope = null;
    this.cantidad = 0;
  }
 
  aArreglo() {
    const r = [];
    let a = this.tope;
    while (a !== null) { r.push(a.dato); a = a.siguiente; }
    return r.reverse();
  }
}
 
module.exports = Pila;