// Construir las URL de la API REST según el entorno de ejecución.
const url = (ruta) => new URL(
  ruta,
  new URL(import.meta.env.BASE_URL, window.location.origin),
).href;

// Almacenar las respuestas y solicitudes pendientes por URL.
const cache = new Map();
const pendientes = new Map();

// Limpiar las respuestas almacenadas en memoria.
export function limpiarCache() {
  cache.clear();
}

// Comprobar si una consulta ha sido cancelada.
function comprobarCancelacion(signal) {
  if (signal?.aborted) {
    throw new DOMException(
      'Solicitud cancelada',
      'AbortError',
    );
  }
}

// Validar la estructura general de una respuesta REST.
function validarRespuesta(datos, tipo) {
  if (tipo === 'arreglo') {
    if (!Array.isArray(datos)) {
      throw new Error('Respuesta inválida');
    }

    return;
  }

  if (
    datos === null ||
    typeof datos !== 'object' ||
    Array.isArray(datos)
  ) {
    throw new Error('Respuesta inválida');
  }
}

// Ejecutar una consulta REST con caché y solicitudes compartidas.
async function consultar(ruta, tipo, signal) {
  comprobarCancelacion(signal);

  const direccion = url(ruta);

  if (cache.has(direccion)) {
    return cache.get(direccion);
  }

  if (!pendientes.has(direccion)) {
    const pendiente = (async () => {
      const respuesta = await fetch(direccion);

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      const datos = await respuesta.json();

      validarRespuesta(datos, tipo);

      cache.set(direccion, datos);

      return datos;
    })().finally(() => {
      pendientes.delete(direccion);
    });

    pendientes.set(direccion, pendiente);
  }

  const datos = await pendientes.get(direccion);

  comprobarCancelacion(signal);

  return datos;
}

// Consultar los géneros literarios.
export function obtenerGeneros(signal) {
  return consultar(
    'api/generos',
    'arreglo',
    signal,
  );
}

// Consultar los libros y aplicar el filtro por género.
export function obtenerLibros(genero = '', signal) {
  const ruta = genero
    ? `api/libros?genero=${encodeURIComponent(genero)}`
    : 'api/libros';

  return consultar(
    ruta,
    'arreglo',
    signal,
  );
}

// Consultar el detalle de un libro mediante REST.
export function obtenerLibroPorId(id, signal) {
  return consultar(
    `api/libros/${encodeURIComponent(id)}`,
    'objeto',
    signal,
  );
}

// Consultar los usuarios registrados.
export function obtenerUsuarios(signal) {
  return consultar(
    'api/usuarios',
    'arreglo',
    signal,
  );
}

// Consultar el detalle de un usuario mediante REST.
export function obtenerUsuarioPorId(id, signal) {
  return consultar(
    `api/usuarios/${encodeURIComponent(id)}`,
    'objeto',
    signal,
  );
}

// Consultar los préstamos y aplicar el filtro por estado.
export function obtenerPrestamos(estado = '', signal) {
  const ruta = estado
    ? `api/prestamos?estado=${encodeURIComponent(estado)}`
    : 'api/prestamos';

  return consultar(
    ruta,
    'arreglo',
    signal,
  );
}

// Consultar los indicadores generales de la biblioteca.
export function obtenerResumenBiblioteca(signal) {
  return consultar(
    'api/resumen',
    'objeto',
    signal,
  );
}