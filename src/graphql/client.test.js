import {
  ApolloClient,
  InMemoryCache,
} from '@apollo/client';

import { graphql, HttpResponse } from 'msw';

import { server } from '../mocks/server';

import { crearCliente } from './client';

import {
  DETALLE_LIBRO,
  DETALLE_USUARIO,
} from './queries';

describe('Cliente GraphQL de Lecturas para Todos', () => {
  let cliente;

  // Crear un cliente independiente para cada prueba.
  beforeEach(() => {
    cliente = crearCliente();
  });

  // Finalizar el cliente después de cada prueba.
  afterEach(() => {
    cliente.stop();
  });

  // Configuración del cliente Apollo.

  test('Crea un cliente Apollo con caché en memoria', () => {
    expect(cliente).toBeInstanceOf(ApolloClient);

    expect(cliente.cache).toBeInstanceOf(InMemoryCache);
  });

  // Consultas de libros.

  test('Obtiene el detalle de un libro existente', async () => {
    const { data } = await cliente.query({
      query: DETALLE_LIBRO,
      variables: {
        id: 1,
      },
    });

    expect(data.libro).toMatchObject({
      id: 1,
      titulo: 'El hobbit',
      autor: 'J. R. R. Tolkien',
      isbn: '9780007458424',
      genero: 'Fantasía',
      ejemplaresTotales: 4,
      ejemplaresPrestados: 2,
      ejemplaresDisponibles: 2,
    });

    expect(data.libro.usuariosPrestatarios).toHaveLength(2);
  });

  test('Obtiene un libro sin ejemplares disponibles', async () => {
    const { data } = await cliente.query({
      query: DETALLE_LIBRO,
      variables: {
        id: 4,
      },
    });

    expect(data.libro).toMatchObject({
      id: 4,
      titulo: 'La historia interminable',
      ejemplaresTotales: 2,
      ejemplaresPrestados: 2,
      ejemplaresDisponibles: 0,
    });

    expect(data.libro.usuariosPrestatarios).toEqual([
      expect.objectContaining({
        id: 3,
        nombre: 'Valentina Muñoz',
        fechaPrestamo: '2026-12-05',
        fechaDevolucion: '2026-12-26',
      }),
      expect.objectContaining({
        id: 4,
        nombre: 'Sebastián Rojas',
        fechaPrestamo: '2026-12-06',
        fechaDevolucion: '2026-12-27',
      }),
    ]);
  });

  test('Devuelve null para un libro inexistente', async () => {
    const { data } = await cliente.query({
      query: DETALLE_LIBRO,
      variables: {
        id: 999,
      },
    });

    expect(data.libro).toBeNull();
  });

  // Consultas de usuarios.

  test('Obtiene un usuario con préstamos activos', async () => {
    const { data } = await cliente.query({
      query: DETALLE_USUARIO,
      variables: {
        id: 1,
      },
    });

    expect(data.usuario).toMatchObject({
      id: 1,
      nombre: 'Camila González',
      cantidadPrestamosActivos: 2,
    });

    expect(data.usuario.prestamosActivos).toHaveLength(2);

    expect(data.usuario.prestamosActivos[0]).toMatchObject({
      fechaPrestamo: '2026-12-01',
      fechaDevolucion: '2026-12-22',
      estado: 'activo',
      libro: {
        id: 1,
        titulo: 'El hobbit',
        autor: 'J. R. R. Tolkien',
        isbn: '9780007458424',
      },
    });

    expect(data.usuario.prestamosActivos[1]).toMatchObject({
      libro: {
        id: 6,
        titulo: 'Dune',
        autor: 'Frank Herbert',
        isbn: '9780441172719',
      },
    });
  });

  test('Obtiene un usuario sin préstamos activos', async () => {
    const { data } = await cliente.query({
      query: DETALLE_USUARIO,
      variables: {
        id: 10,
      },
    });

    expect(data.usuario).toMatchObject({
      id: 10,
      nombre: 'Javier Soto',
      cantidadPrestamosActivos: 0,
      prestamosActivos: [],
    });
  });

  test('Devuelve null para un usuario inexistente', async () => {
    const { data } = await cliente.query({
      query: DETALLE_USUARIO,
      variables: {
        id: 999,
      },
    });

    expect(data.usuario).toBeNull();
  });

  // Caché de Apollo Client.

  test('Reutiliza una consulta almacenada en caché', async () => {
    let solicitudes = 0;

    server.use(
      graphql.query('DetalleLibro', () => {
        solicitudes += 1;

        return HttpResponse.json({
          data: {
            libro: null,
          },
        });
      }),
    );

    const opciones = {
      query: DETALLE_LIBRO,
      variables: {
        id: 999,
      },
    };

    const primera = await cliente.query(opciones);
    const segunda = await cliente.query(opciones);

    expect(primera.data).toEqual(segunda.data);

    expect(solicitudes).toBe(1);
  });

  test('Mantiene una caché independiente para cada cliente', async () => {
    let solicitudes = 0;

    server.use(
      graphql.query('DetalleLibro', () => {
        solicitudes += 1;

        return HttpResponse.json({
          data: {
            libro: null,
          },
        });
      }),
    );

    const segundoCliente = crearCliente();

    const opciones = {
      query: DETALLE_LIBRO,
      variables: {
        id: 999,
      },
    };

    try {
      await cliente.query(opciones);

      await segundoCliente.query(opciones);

      expect(cliente.cache).not.toBe(segundoCliente.cache);

      expect(solicitudes).toBe(2);
    } finally {
      segundoCliente.stop();
    }
  });

  // Manejo de errores GraphQL.

  test('Gestiona un error devuelto por GraphQL', async () => {
    server.use(
      graphql.query('DetalleLibro', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Error al consultar el libro',
            },
          ],
        });
      }),
    );

    await expect(
      cliente.query({
        query: DETALLE_LIBRO,
        variables: {
          id: 1,
        },
      }),
    ).rejects.toThrow('Error al consultar el libro');
  });

  test('Gestiona un error HTTP del servicio GraphQL', async () => {
    server.use(
      graphql.query('DetalleUsuario', () => {
        return HttpResponse.json(
          {
            mensaje: 'Error interno',
          },
          {
            status: 500,
          },
        );
      }),
    );

    await expect(
      cliente.query({
        query: DETALLE_USUARIO,
        variables: {
          id: 1,
        },
      }),
    ).rejects.toMatchObject({
      statusCode: 500,
    });
  });

  // Recuperación después de errores.

  test('Permite recuperar una consulta después de un error', async () => {
    server.use(
      graphql.query('DetalleLibro', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Servicio temporalmente no disponible',
            },
          ],
        });
      }),
    );

    const opciones = {
      query: DETALLE_LIBRO,
      variables: {
        id: 1,
      },
    };

    await expect(
      cliente.query(opciones),
    ).rejects.toThrow(
      'Servicio temporalmente no disponible',
    );

    server.resetHandlers();

    const { data } = await cliente.query(opciones);

    expect(data.libro).toMatchObject({
      id: 1,
      titulo: 'El hobbit',
    });
  });
});