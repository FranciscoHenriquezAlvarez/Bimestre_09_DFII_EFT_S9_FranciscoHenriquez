import { http, HttpResponse, graphql } from 'msw';

import {
  obtenerGeneros,
  obtenerLibros,
  obtenerLibroPorId,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  obtenerPrestamos,
  obtenerResumenBiblioteca,
} from '../utils/biblioteca.js';

// Handlers de las API REST y GraphQL de Lecturas para Todos.
export const handlers = [
  // API REST.

  // Consultar los géneros literarios.
  http.get('*/api/generos', () => {
    return HttpResponse.json(obtenerGeneros());
  }),

  // Consultar los libros y aplicar el filtro por género.
  http.get('*/api/libros', ({ request }) => {
    const url = new URL(request.url);
    const genero = url.searchParams.get('genero') || '';

    return HttpResponse.json(obtenerLibros(genero));
  }),

  // Consultar un libro mediante su identificador.
  http.get('*/api/libros/:id', ({ params }) => {
    const libro = obtenerLibroPorId(params.id);

    if (!libro) {
      return HttpResponse.json(
        {
          mensaje: 'Libro no encontrado.',
        },
        {
          status: 404,
        },
      );
    }

    return HttpResponse.json(libro);
  }),

  // Consultar los usuarios y sus préstamos activos.
  http.get('*/api/usuarios', () => {
    return HttpResponse.json(obtenerUsuarios());
  }),

  // Consultar un usuario mediante su identificador.
  http.get('*/api/usuarios/:id', ({ params }) => {
    const usuario = obtenerUsuarioPorId(params.id);

    if (!usuario) {
      return HttpResponse.json(
        {
          mensaje: 'Usuario no encontrado.',
        },
        {
          status: 404,
        },
      );
    }

    return HttpResponse.json(usuario);
  }),

  // Consultar los préstamos y aplicar el filtro por estado.
  http.get('*/api/prestamos', ({ request }) => {
    const url = new URL(request.url);
    const estado = url.searchParams.get('estado') || '';

    return HttpResponse.json(obtenerPrestamos(estado));
  }),

  // Consultar los indicadores generales de la biblioteca.
  http.get('*/api/resumen', () => {
    return HttpResponse.json(obtenerResumenBiblioteca());
  }),

  // API GraphQL.

  // Consultar el detalle de un libro y sus usuarios prestatarios.
  graphql.query('DetalleLibro', ({ variables }) => {
    const libro = obtenerLibroPorId(variables.id);

    return HttpResponse.json({
      data: {
        libro,
      },
    });
  }),

  // Consultar el detalle de un usuario y sus préstamos activos.
  graphql.query('DetalleUsuario', ({ variables }) => {
    const usuario = obtenerUsuarioPorId(variables.id);

    return HttpResponse.json({
      data: {
        usuario,
      },
    });
  }),
];