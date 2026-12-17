const Recepcion = require('./Recepcion');
 
const DURACION = 20; 
 
const hm = (h, m) => (h - 8) * 60 + m;
const formato = (min) => {
  const total = 8 * 60 + min;
  return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
};
 
const LLEGADAS = [
  { mascota: 'Toby',   tipo: 'General',  horaLlegada: hm(8, 0),  motivo: 'Control de vacunas' },
  { mascota: 'Max',    tipo: 'General',  horaLlegada: hm(8, 5),  motivo: 'Revisión de piel' },
  { mascota: 'Luna',   tipo: 'Urgencia', horaLlegada: hm(8, 10), motivo: 'Intoxicación' },
  { mascota: 'Simón',  tipo: 'General',  horaLlegada: hm(8, 20), motivo: 'Corte de uñas' },
  { mascota: 'Kira',   tipo: 'Urgencia', horaLlegada: hm(8, 25), motivo: 'Herida en pata' },
  { mascota: 'Nala',   tipo: 'General',  horaLlegada: hm(8, 40), motivo: 'Desparasitación' },
  { mascota: 'Rocky',  tipo: 'Urgencia', horaLlegada: hm(9, 0),  motivo: 'Dificultad para respirar' },
];
 
function simular(llegadas) {
  const recepcion = new Recepcion();
  const atenciones = [];
  let reloj = 0;
  let i = 0; 
 
  while (i < llegadas.length || recepcion.hayEspera()) {

    while (i < llegadas.length && llegadas[i].horaLlegada <= reloj) {
      recepcion.registrarLlegada(llegadas[i]);
      i++;
    }

    if (!recepcion.hayEspera()) {
      reloj = llegadas[i].horaLlegada;
      continue;
    }
  
    const turno = recepcion.llamarSiguiente();
    atenciones.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.horaLlegada,
      inicio: reloj,
      espera: reloj - turno.horaLlegada,
    });
    reloj += DURACION;
  }
  return atenciones;
}
 
function promedioEspera(atenciones, tipo) {
  let suma = 0, cantidad = 0;
  for (const a of atenciones) {
    if (a.tipo === tipo) { suma += a.espera; cantidad++; }
  }
  return cantidad === 0 ? 0 : suma / cantidad;
}
 
if (require.main === module) {
  const atenciones = simular(LLEGADAS);
  console.log('=== Simulación: sábado en la mañana (20 min por atención, 1 consultorio) ===\n');
  console.log('Orden | Mascota | Tipo     | Llegada | Atención | Espera');
  atenciones.forEach((a, k) => {
    console.log(
      `${String(k + 1).padStart(5)} | ${a.mascota.padEnd(7)} | ${a.tipo.padEnd(8)} | ${formato(a.llegada)}   | ${formato(a.inicio)}    | ${a.espera} min`
    );
  });
  console.log(`\nEspera promedio urgencias: ${promedioEspera(atenciones, 'Urgencia').toFixed(2)} min`);
  console.log(`Espera promedio generales: ${promedioEspera(atenciones, 'General').toFixed(2)} min`);
}
 
module.exports = { simular, promedioEspera, LLEGADAS, formato };