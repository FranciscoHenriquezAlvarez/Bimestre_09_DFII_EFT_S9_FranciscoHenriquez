import { http, HttpResponse } from 'msw';

import { server } from '../mocks/server';
import { limpiarCache } from '../services/bibliotecaService';

import { crearStore } from './store';

import {
  cargarGeneros,
  cargarLibros,
  cargarUsuarios,
  cargarPrestamos,
  cargarResumen,
} from './bibliotecaSlice';

import {
  establecerGenero,
} from './filtrosSlice';

describe('Almacén bibliotecario mediante Redux', () => {
  let store;

  // Crear un almacén independiente para cada prueba.
  beforeEach(() => {
    store = crearStore();
  });

  // Verificar la estructura inicial del almacén.

  test('Inicializa correctamente los recursos bibliotecarios', () => {
    const biblioteca = store.getState().biblioteca;

    const estadoInicial = {
      datos: [],
      cargando: false,
      error: '',
      solicitudId: null,
    };

    expect(biblioteca).toEqual({
      generos: estadoInicial,
      libros: estadoInicial,
      usuarios: estadoInicial,
      prestamos: estadoInicial,
      resumen: {
        ...estadoInicial,
        datos: null,
      },
    });
  });

  test('Mantiene almacenes Redux independientes', () => {
    const segundoStore = crearStore();

    store.dispatch(
      establecerGenero('Fantasía'),
    );

    expect(
      store.getState().filtros.genero,
    ).toBe('Fantasía');

    expect(
      segundoStore.getState().filtros.genero,
    ).toBe('');
  });

  // Verificar las consultas REST mediante Redux.

  test('Carga los cinco géneros literarios', async () => {
    await store.dispatch(
      cargarGeneros(),
    ).unwrap();

    expect(
      store.getState().biblioteca.generos,
    ).toEqual({
      datos: [
        'Ciencia ficción',
        'Fantasía',
        'Literatura clásica',
        'Misterio',
        'Romance',
      ],
      cargando: false,
      error: '',
      solicitudId: null,
    });
  });

  test('Carga el catálogo completo de libros', async () => {
    await store.dispatch(
      cargarLibros(),
    ).unwrap();

    const libros = store.getState().biblioteca.libros;

    expect(libros.datos).toHaveLength(25);
    expect(libros.cargando).toBe(false);
    expect(libros.error).toBe('');
    expect(libros.solicitudId).toBeNull();
  });

  test('Carga los libros filtrados por género', async () => {
    await store.dispatch(
      cargarLibros('Fantasía'),
    ).unwrap();

    const libros = store.getState().biblioteca.libros.datos;

    expect(libros).toHaveLength(5);

    expect(
      libros.every((libro) => libro.genero === 'Fantasía'),
    ).toBe(true);
  });

  test('Carga los diez usuarios registrados', async () => {
    await store.dispatch(
      cargarUsuarios(),
    ).unwrap();

    const usuarios = store.getState().biblioteca.usuarios;

    expect(usuarios.datos).toHaveLength(10);
    expect(usuarios.cargando).toBe(false);
    expect(usuarios.error).toBe('');
  });

  test('Carga todos los préstamos bibliotecarios', async () => {
    await store.dispatch(
      cargarPrestamos(),
    ).unwrap();

    const prestamos = store.getState().biblioteca.prestamos;

    expect(prestamos.datos).toHaveLength(20);
    expect(prestamos.cargando).toBe(false);
    expect(prestamos.error).toBe('');
  });

  test('Carga los préstamos filtrados por estado', async () => {
    await store.dispatch(
      cargarPrestamos('activo'),
    ).unwrap();

    const prestamos = store.getState().biblioteca.prestamos.datos;

    expect(prestamos).toHaveLength(16);

    expect(
      prestamos.every((prestamo) => prestamo.estado === 'activo'),
    ).toBe(true);
  });

  test('Carga el resumen general de la biblioteca', async () => {
    await store.dispatch(
      cargarResumen(),
    ).unwrap();

    expect(
      store.getState().biblioteca.resumen.datos,
    ).toEqual({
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

  // Verificar los estados de carga.

  test('Registra el estado de carga durante una consulta', async () => {
    const solicitud = store.dispatch(
      cargarLibros(),
    );

    const estadoPendiente = store.getState().biblioteca.libros;

    expect(estadoPendiente.cargando).toBe(true);
    expect(estadoPendiente.error).toBe('');
    expect(estadoPendiente.solicitudId).toBe(solicitud.requestId);

    await solicitud.unwrap();

    const estadoFinal = store.getState().biblioteca.libros;

    expect(estadoFinal.cargando).toBe(false);
    expect(estadoFinal.solicitudId).toBeNull();
  });

  // Verificar errores y recuperación.

  test('Registra un error HTTP en el estado global', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json(
          { mensaje: 'Servicio no disponible' },
          { status: 503 },
        );
      }),
    );

    const resultado = await store.dispatch(
      cargarLibros(),
    );

    expect(
      cargarLibros.rejected.match(resultado),
    ).toBe(true);

    expect(
      store.getState().biblioteca.libros,
    ).toEqual({
      datos: [],
      cargando: false,
      error: 'Error HTTP 503',
      solicitudId: null,
    });
  });

  test('Recupera una consulta después de un error', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json(
          { mensaje: 'Error interno' },
          { status: 500 },
        );
      }),
    );

    await store.dispatch(
      cargarLibros(),
    );

    expect(
      store.getState().biblioteca.libros.error,
    ).toBe('Error HTTP 500');

    server.resetHandlers();

    limpiarCache();

    await store.dispatch(
      cargarLibros(),
    ).unwrap();

    const libros = store.getState().biblioteca.libros;

    expect(libros.datos).toHaveLength(25);
    expect(libros.error).toBe('');
    expect(libros.cargando).toBe(false);
  });

  test('Mantiene independientes los errores de cada recurso', async () => {
    server.use(
      http.get('*/api/prestamos', () => {
        return HttpResponse.json(
          { mensaje: 'Error interno' },
          { status: 500 },
        );
      }),
    );

    await store.dispatch(
      cargarPrestamos(),
    );

    await store.dispatch(
      cargarLibros(),
    ).unwrap();

    const biblioteca = store.getState().biblioteca;

    expect(biblioteca.prestamos.error).toBe('Error HTTP 500');
    expect(biblioteca.libros.error).toBe('');
    expect(biblioteca.libros.datos).toHaveLength(25);
  });

  // Verificar la cancelación de solicitudes.

  test('Cancela una consulta sin registrar un error visible', async () => {
    let liberarRespuesta;
    let confirmarInicio;
    let confirmarFinalizacion;

    const inicio = new Promise((resolve) => {
      confirmarInicio = resolve;
    });

    const respuestaPendiente = new Promise((resolve) => {
      liberarRespuesta = resolve;
    });

    const finalizacion = new Promise((resolve) => {
      confirmarFinalizacion = resolve;
    });

    server.use(
      http.get('*/api/generos', async () => {
        confirmarInicio();

        await respuestaPendiente;

        return HttpResponse.json(['Fantasía']);
      }),
    );

    // Esperar la respuesta HTTP compartida antes de limpiar el entorno.
    const observarRespuesta = ({ request }) => {
      if (new URL(request.url).pathname.endsWith('/api/generos')) {
        confirmarFinalizacion();
      }
    };

    server.events.on('response:mocked', observarRespuesta);

    const solicitud = store.dispatch(
      cargarGeneros(),
    );

    try {
      await inicio;

      solicitud.abort();

      const resultado = await solicitud;

      expect(resultado.meta.aborted).toBe(true);

      expect(
        store.getState().biblioteca.generos,
      ).toEqual({
        datos: [],
        cargando: false,
        error: '',
        solicitudId: null,
      });
    } finally {
      liberarRespuesta();

      await finalizacion;

      server.events.removeListener(
        'response:mocked',
        observarRespuesta,
      );

      // Esperar que el servicio complete la solicitud compartida.
      const { obtenerGeneros } = await import(
        '../services/bibliotecaService'
      );

      await obtenerGeneros();
    }
  });

  // Verificar la protección frente a respuestas antiguas.

  test('Ignora una respuesta exitosa de una consulta antigua', () => {
    store.dispatch(
      cargarLibros.pending('solicitud-antigua', 'Fantasía'),
    );

    store.dispatch(
      cargarLibros.pending('solicitud-nueva', 'Misterio'),
    );

    store.dispatch(
      cargarLibros.fulfilled(
        [{ id: 1, genero: 'Fantasía' }],
        'solicitud-antigua',
        'Fantasía',
      ),
    );

    expect(
      store.getState().biblioteca.libros,
    ).toEqual({
      datos: [],
      cargando: true,
      error: '',
      solicitudId: 'solicitud-nueva',
    });

    const datosNuevos = [
      { id: 11, genero: 'Misterio' },
    ];

    store.dispatch(
      cargarLibros.fulfilled(
        datosNuevos,
        'solicitud-nueva',
        'Misterio',
      ),
    );

    expect(
      store.getState().biblioteca.libros,
    ).toEqual({
      datos: datosNuevos,
      cargando: false,
      error: '',
      solicitudId: null,
    });
  });

  test('Ignora el error de una consulta antigua', () => {
    store.dispatch(
      cargarLibros.pending('solicitud-antigua', 'Fantasía'),
    );

    store.dispatch(
      cargarLibros.pending('solicitud-nueva', 'Misterio'),
    );

    store.dispatch(
      cargarLibros.rejected(
        new Error('Error de consulta antigua'),
        'solicitud-antigua',
        'Fantasía',
      ),
    );

    expect(
      store.getState().biblioteca.libros,
    ).toEqual({
      datos: [],
      cargando: true,
      error: '',
      solicitudId: 'solicitud-nueva',
    });
  });

  // Verificar los mensajes de error predeterminados.

  test('Utiliza un mensaje predeterminado ante un error sin descripción', () => {
    store.dispatch(
      cargarLibros.pending('solicitud-1', ''),
    );

    store.dispatch(
      cargarLibros.rejected(
        {},
        'solicitud-1',
        '',
      ),
    );

    expect(
      store.getState().biblioteca.libros.error,
    ).toBe('No fue posible cargar los datos.');

    expect(
      store.getState().biblioteca.libros.cargando,
    ).toBe(false);
  });

  test('Conserva los datos anteriores cuando una nueva consulta falla', async () => {
    await store.dispatch(
      cargarLibros(),
    ).unwrap();

    const datosAnteriores = store.getState().biblioteca.libros.datos;

    limpiarCache();

    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json(
          { mensaje: 'Servicio no disponible' },
          { status: 503 },
        );
      }),
    );

    await store.dispatch(
      cargarLibros(),
    );

    const libros = store.getState().biblioteca.libros;

    expect(libros.datos).toEqual(datosAnteriores);
    expect(libros.error).toBe('Error HTTP 503');
    expect(libros.cargando).toBe(false);
    expect(libros.solicitudId).toBeNull();
  });
});