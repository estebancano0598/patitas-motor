const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};
 
const pesos = (n) => '$' + n.toLocaleString('es-CO');
 
function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}
 
function listarCatalogo(categoria, nivel = 0, salida = console.log) {
  salida(' '.repeat(nivel * 2) + categoria.nombre);
  for (const s of categoria.servicios) {
    salida(' '.repeat((nivel + 1) * 2) + `${s.nombre} - ${pesos(s.precio)}`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1, salida);
  }
}
 
function profundidad(categoria) {
  let masProfunda = 0;
  for (const sub of categoria.subcategorias) {
    masProfunda = Math.max(masProfunda, profundidad(sub));
  }
  return 1 + masProfunda;
}
 
module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };