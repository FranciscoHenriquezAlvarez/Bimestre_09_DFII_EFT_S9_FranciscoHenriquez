import { http, HttpResponse } from 'msw';

import { server } from '../mocks/server';

import {
  limpiarCache,
  obtenerGeneros,
  obtenerLibros,
  obtenerLibroPorId,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  obtenerPrestamos,
  obtenerResumenBiblioteca,
} from './bibliotecaService';

describe('Servicio REST de Lecturas para Todos', () => {
  // Consultas de géneros y libros.

  test('Obtiene los cinco géneros literarios', async () => {
    const generos = await obtenerGeneros();

    expect(generos).toEqual([
      'Ciencia ficción',
      'Fantasía',
      'Literatura clásica',
      'Misterio',
      'Romance',
    ]);
  });

  test('Obtiene los 25 libros del catálogo', async () => {
    const libros = await obtenerLibros();

    expect(libros).toHaveLength(25);
  });

  test('Filtra los libros por género', async () => {
    const libros = await obtenerLibros('Fantasía');

    expect(libros).toHaveLength(5);

    expect(
      libros.every((libro) => libro.genero === 'Fantasía'),
    ).toBe(true);
  });

  test('Devuelve un arreglo vacío para un género inexistente', async () => {
    const libros = await obtenerLibros('Inexistente');

    expect(libros).toEqual([]);
  });

  test('Obtiene el detalle de un libro existente', async () => {
    const libro = await obtenerLibroPorId(4);

    expect(libro).toMatchObject({
      id: 4,
      titulo: 'La historia interminable',
      autor: 'Michael Ende',
      isbn: '9788420425184',
      ejemplaresTotales: 2,
      ejemplaresPrestados: 2,
      ejemplaresDisponibles: 0,
    });

    expect(libro.usuariosPrestatarios).toHaveLength(2);
  });

  test('Gestiona la consulta de un libro inexistente', async () => {
    await expect(
      obtenerLibroPorId(999),
    ).rejects.toThrow('Error HTTP 404');
  });

  // Consultas de usuarios.

  test('Obtiene los diez usuarios registrados', async () => {
    const usuarios = await obtenerUsuarios();

    expect(usuarios).toHaveLength(10);
  });

  test('Obtiene un usuario y sus préstamos activos', async () => {
    const usuario = await obtenerUsuarioPorId(1);

    expect(usuario).toMatchObject({
      id: 1,
      nombre: 'Camila González',
      cantidadPrestamosActivos: 2,
    });

    expect(usuario.prestamosActivos).toHaveLength(2);
  });

  test('Gestiona la consulta de un usuario inexistente', async () => {
    await expect(
      obtenerUsuarioPorId(999),
    ).rejects.toThrow('Error HTTP 404');
  });

  // Consultas de préstamos.

  test('Obtiene todos los préstamos', async () => {
    const prestamos = await obtenerPrestamos();

    expect(prestamos).toHaveLength(20);
  });

  test('Obtiene únicamente los préstamos activos', async () => {
    const prestamos = await obtenerPrestamos('activo');

    expect(prestamos).toHaveLength(16);

    expect(
      prestamos.every((prestamo) => prestamo.estado === 'activo'),
    ).toBe(true);
  });

  test('Obtiene únicamente los préstamos devueltos', async () => {
    const prestamos = await obtenerPrestamos('devuelto');

    expect(prestamos).toHaveLength(4);

    expect(
      prestamos.every((prestamo) => prestamo.estado === 'devuelto'),
    ).toBe(true);
  });

  test('Devuelve un arreglo vacío para un estado inexistente', async () => {
    const prestamos = await obtenerPrestamos('inexistente');

    expect(prestamos).toEqual([]);
  });

  // Indicadores generales.

  test('Obtiene el resumen general de la biblioteca', async () => {
    const resumen = await obtenerResumenBiblioteca();

    expect(resumen).toEqual({
      totalLibros: 25,
      totalGeneros: 5,
      ejemplaresTotales: 85,
      ejemplaresPrestados: 16,
      ejemplaresDisponibles: 69,
      totalUsuarios: 10,
      usuariosConPrestamos: 8,
      usuariosSinPrestamos: 2,
      prestamosActivos: 16,
      prestamosDevueltos: 4,
      librosSinDisponibilidad: 3,
    });
  });

  // Caché y solicitudes pendientes.

  test('Reutiliza una respuesta almacenada en caché', async () => {
    let solicitudes = 0;

    server.use(
      http.get('*/api/generos', () => {
        solicitudes += 1;

        return HttpResponse.json(['Fantasía']);
      }),
    );

    const primera = await obtenerGeneros();
    const segunda = await obtenerGeneros();

    expect(primera).toBe(segunda);
    expect(solicitudes).toBe(1);
  });

  test('Comparte solicitudes simultáneas para una misma URL', async () => {
    let solicitudes = 0;

    server.use(
      http.get('*/api/generos', () => {
        solicitudes += 1;

        return HttpResponse.json(['Fantasía']);
      }),
    );

    const [primera, segunda] = await Promise.all([
      obtenerGeneros(),
      obtenerGeneros(),
    ]);

    expect(primera).toBe(segunda);
    expect(solicitudes).toBe(1);
  });

  test('Mantiene cachés independientes para distintos géneros', async () => {
    const fantasia = await obtenerLibros('Fantasía');
    const misterio = await obtenerLibros('Misterio');

    expect(fantasia).toHaveLength(5);
    expect(misterio).toHaveLength(5);

    expect(fantasia).not.toBe(misterio);

    expect(
      fantasia.every((libro) => libro.genero === 'Fantasía'),
    ).toBe(true);

    expect(
      misterio.every((libro) => libro.genero === 'Misterio'),
    ).toBe(true);
  });

  test('Realiza una nueva solicitud después de limpiar la caché', async () => {
    let solicitudes = 0;

    server.use(
      http.get('*/api/generos', () => {
        solicitudes += 1;

        return HttpResponse.json(['Fantasía']);
      }),
    );

    await obtenerGeneros();

    limpiarCache();

    await obtenerGeneros();

    expect(solicitudes).toBe(2);
  });

  // Manejo de errores y recuperación.

  test('Gestiona un error HTTP 500', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json(
          { mensaje: 'Error interno' },
          { status: 500 },
        );
      }),
    );

    await expect(
      obtenerLibros(),
    ).rejects.toThrow('Error HTTP 500');
  });

  test('Permite recuperar una consulta después de un error', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json(
          { mensaje: 'Error interno' },
          { status: 500 },
        );
      }),
    );

    await expect(
      obtenerLibros(),
    ).rejects.toThrow('Error HTTP 500');

    server.resetHandlers();

    const libros = await obtenerLibros();

    expect(libros).toHaveLength(25);
  });

  // Validación de respuestas.

  test('Rechaza un objeto cuando se espera un arreglo', async () => {
    server.use(
      http.get('*/api/generos', () => {
        return HttpResponse.json({
          genero: 'Fantasía',
        });
      }),
    );

    await expect(
      obtenerGeneros(),
    ).rejects.toThrow('Respuesta inválida');
  });

  test('Rechaza una respuesta nula cuando se espera un objeto', async () => {
    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json(null);
      }),
    );

    await expect(
      obtenerResumenBiblioteca(),
    ).rejects.toThrow('Respuesta inválida');
  });

  test('Rechaza un valor primitivo cuando se espera un objeto', async () => {
    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json('Respuesta incorrecta');
      }),
    );

    await expect(
      obtenerResumenBiblioteca(),
    ).rejects.toThrow('Respuesta inválida');
  });

  test('Rechaza un arreglo cuando se espera un objeto', async () => {
    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json([]);
      }),
    );

    await expect(
      obtenerResumenBiblioteca(),
    ).rejects.toThrow('Respuesta inválida');
  });

  // Control de cancelación.

  test('Rechaza una consulta previamente cancelada', async () => {
    const controlador = new AbortController();

    controlador.abort();

    await expect(
      obtenerGeneros(controlador.signal),
    ).rejects.toMatchObject({
      name: 'AbortError',
      message: 'Solicitud cancelada',
    });
  });

  test('Rechaza una consulta cancelada mientras está pendiente', async () => {
    const controlador = new AbortController();

    server.use(
      http.get('*/api/generos', () => {
        controlador.abort();

        return HttpResponse.json(['Fantasía']);
      }),
    );

    await expect(
      obtenerGeneros(controlador.signal),
    ).rejects.toMatchObject({
      name: 'AbortError',
      message: 'Solicitud cancelada',
    });
  });
});