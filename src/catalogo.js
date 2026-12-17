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

const DESCUENTO_PAQUETE = 0.10;

function buscarServicio(categoria, nombre) {
  for (const s of categoria.servicios) {
    if (s.nombre === nombre) return s;
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) return encontrado; 
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const s of categoria.servicios) {
    if (s.nombre === nombre) return [categoria.nombre, s.nombre];
  }
  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta !== null) return [categoria.nombre, ...ruta];
  }
  return null;
}

function sumarPrecios(categoria) {
  let total = 0;
  for (const s of categoria.servicios) total += s.precio;
  for (const sub of categoria.subcategorias) total += sumarPrecios(sub);
  return total;
}

function precioPaquete(categoria) {
  return Math.round(sumarPrecios(categoria) * (1 - DESCUENTO_PAQUETE));
}

function recolectarEnRango(categoria, min, max, resultado) {
  for (const s of categoria.servicios) {
    if (s.precio >= min && s.precio <= max) resultado.push(s);
  }
  for (const sub of categoria.subcategorias) {
    recolectarEnRango(sub, min, max, resultado);
  }
}

function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  recolectarEnRango(categoria, min, max, resultado);
  return resultado;
}
 
module.exports = {
  catalogo, contarServicios, listarCatalogo, profundidad,
  buscarServicio, rutaDeServicio, sumarPrecios, precioPaquete, serviciosEnRango,
};