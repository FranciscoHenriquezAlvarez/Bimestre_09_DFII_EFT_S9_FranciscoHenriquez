import { libros } from '../data/libros.js';
import { usuarios } from '../data/usuarios.js';
import { prestamos } from '../data/prestamos.js';

// Obtener los préstamos que se encuentran activos.
function obtenerPrestamosActivos() {
  return prestamos.filter(
    (prestamo) => prestamo.estado === 'activo',
  );
}

// Incorporar la información del libro y del usuario a un préstamo.
function enriquecerPrestamo(prestamo) {
  const libro = libros.find(
    (elemento) => elemento.id === prestamo.libroId,
  );

  const usuario = usuarios.find(
    (elemento) => elemento.id === prestamo.usuarioId,
  );

  return {
    ...prestamo,
    libro,
    usuario,
  };
}

// Incorporar la disponibilidad y los usuarios prestatarios.
function enriquecerLibro(libro) {
  const prestamosActivos = obtenerPrestamosActivos().filter(
    (prestamo) => prestamo.libroId === libro.id,
  );

  const ejemplaresPrestados = prestamosActivos.length;

  const ejemplaresDisponibles =
    libro.ejemplaresTotales - ejemplaresPrestados;

  const usuariosPrestatarios = prestamosActivos.map(
    (prestamo) => {
      const usuario = usuarios.find(
        (elemento) => elemento.id === prestamo.usuarioId,
      );

      return {
        ...usuario,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucion: prestamo.fechaDevolucion,
      };
    },
  );

  return {
    ...libro,
    ejemplaresPrestados,
    ejemplaresDisponibles,
    usuariosPrestatarios,
  };
}

// Incorporar los préstamos activos de un usuario.
function enriquecerUsuario(usuario) {
  const prestamosActivos = obtenerPrestamosActivos()
    .filter(
      (prestamo) => prestamo.usuarioId === usuario.id,
    )
    .map(enriquecerPrestamo);

  return {
    ...usuario,
    cantidadPrestamosActivos: prestamosActivos.length,
    prestamosActivos,
  };
}

// Obtener los géneros literarios sin duplicaciones.
export function obtenerGeneros() {
  return [...new Set(
    libros.map((libro) => libro.genero),
  )].sort(
    (a, b) => a.localeCompare(b, 'es'),
  );
}

// Obtener los libros y aplicar el filtro por género.
export function obtenerLibros(genero = '') {
  const librosFiltrados = genero
    ? libros.filter((libro) => libro.genero === genero)
    : libros;

  return librosFiltrados.map(enriquecerLibro);
}

// Obtener un libro mediante su identificador.
export function obtenerLibroPorId(id) {
  const libro = libros.find(
    (elemento) => elemento.id === Number(id),
  );

  return libro ? enriquecerLibro(libro) : null;
}

// Obtener todos los usuarios y sus préstamos activos.
export function obtenerUsuarios() {
  return usuarios.map(enriquecerUsuario);
}

// Obtener un usuario mediante su identificador.
export function obtenerUsuarioPorId(id) {
  const usuario = usuarios.find(
    (elemento) => elemento.id === Number(id),
  );

  return usuario ? enriquecerUsuario(usuario) : null;
}

// Obtener los préstamos y aplicar un filtro por estado.
export function obtenerPrestamos(estado = '') {
  const prestamosFiltrados = estado
    ? prestamos.filter(
      (prestamo) => prestamo.estado === estado,
    )
    : prestamos;

  return prestamosFiltrados.map(enriquecerPrestamo);
}

// Calcular los indicadores generales de la biblioteca.
export function obtenerResumenBiblioteca() {
  const librosActualizados = obtenerLibros();
  const usuariosActualizados = obtenerUsuarios();

  const ejemplaresTotales = librosActualizados.reduce(
    (total, libro) => total + libro.ejemplaresTotales,
    0,
  );

  const ejemplaresPrestados = librosActualizados.reduce(
    (total, libro) => total + libro.ejemplaresPrestados,
    0,
  );

  const ejemplaresDisponibles = librosActualizados.reduce(
    (total, libro) => total + libro.ejemplaresDisponibles,
    0,
  );

  const usuariosConPrestamos = usuariosActualizados.filter(
    (usuario) => usuario.cantidadPrestamosActivos > 0,
  ).length;

  return {
    totalLibros: libros.length,
    totalGeneros: obtenerGeneros().length,
    ejemplaresTotales,
    ejemplaresPrestados,
    ejemplaresDisponibles,
    totalUsuarios: usuarios.length,
    usuariosConPrestamos,
    usuariosSinPrestamos: usuarios.length - usuariosConPrestamos,
    prestamosActivos: obtenerPrestamosActivos().length,
    prestamosDevueltos: obtenerPrestamos('devuelto').length,
    librosSinDisponibilidad: librosActualizados.filter(
      (libro) => libro.ejemplaresDisponibles === 0,
    ).length,
  };
}