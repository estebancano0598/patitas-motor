const ListaEnlazada = require('./ListaEnlazada');
 
class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }
 
  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }
 
  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }
 
  obtenerMascotas() {
    return [...this.historiales.keys()];
  }
 
  costoTotal(mascota) {
    const h = this.obtenerHistorial(mascota);
    let total = 0;
    if (h) h.recorrer((a) => { total += a.costo; });
    return total;
  }
 
  buscarVacunacion(mascota) {
    const h = this.obtenerHistorial(mascota);
    if (!h) return null;
    return h.buscar((a) => a.motivo.toLowerCase().includes('vacunación'));
  }
}
 
module.exports = RegistroClinico;