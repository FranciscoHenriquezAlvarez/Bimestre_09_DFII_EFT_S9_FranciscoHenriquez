import {
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { Provider } from 'react-redux';

import {
  MemoryRouter,
  Routes,
  Route,
  useParams,
} from 'react-router-dom';

import {
  http,
  HttpResponse,
  delay,
} from 'msw';

import Prestamos from './Prestamos';

import { crearStore } from '../store/store';

import {
  establecerEstadoPrestamos,
} from '../store/filtrosSlice';

import { server } from '../mocks/server';

import {
  obtenerPrestamos,
} from '../utils/biblioteca';

// Simular la página de destino del usuario.
function DestinoUsuario() {
  const { id } = useParams();

  return (
    <h1>Detalle del usuario {id}</h1>
  );
}

// Simular la página de destino del libro.
function DestinoLibro() {
  const { id } = useParams();

  return (
    <h1>Detalle del libro {id}</h1>
  );
}

// Renderizar el módulo con Redux y React Router.
function renderizarPrestamos(store = crearStore()) {
  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/prestamos']}>
        <Routes>
          <Route
            path="/prestamos"
            element={<Prestamos />}
          />

          <Route
            path="/usuarios/:id"
            element={<DestinoUsuario />}
          />

          <Route
            path="/libros/:id"
            element={<DestinoLibro />}
          />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );

  return {
    ...resultado,
    store,
  };
}

// Esperar la carga del listado general.
async function esperarPrestamos() {
  await screen.findByText(
    '20 préstamos encontrados',
  );
}

// Obtener el selector de estados.
function obtenerSelector() {
  return screen.getByRole('combobox', {
    name: 'Estado del préstamo',
  });
}

// Obtener todas las tarjetas de préstamos.
function obtenerTarjetas() {
  return screen.getAllByRole('article');
}

// Obtener la primera tarjeta del listado.
function obtenerPrimeraTarjeta() {
  return within(obtenerTarjetas()[0]);
}

describe('Módulo de préstamos bibliotecarios', () => {
  test('PRE-01: Presenta la estructura inicial', async () => {
    renderizarPrestamos();

    expect(
      screen.getByRole('heading', {
        name: 'Préstamos bibliotecarios',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /Consulta los préstamos activos y devueltos/,
      ),
    ).toBeInTheDocument();

    expect(obtenerSelector()).toHaveValue('');

    expect(
      screen.getByRole('option', {
        name: 'Todos los préstamos',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', {
        name: 'Activos',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', {
        name: 'Devueltos',
      }),
    ).toBeInTheDocument();

    await esperarPrestamos();
  });

  test('PRE-02: Presenta los 20 préstamos registrados', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    expect(obtenerTarjetas()).toHaveLength(20);
  });

  test('PRE-03: Consulta REST y almacena los datos en Redux', async () => {
    const consulta = jest.fn();

    server.use(
      http.get('*/api/prestamos', ({ request }) => {
        consulta(request.method);

        return HttpResponse.json(
          obtenerPrestamos(),
        );
      }),
    );

    const { store } = renderizarPrestamos();

    await esperarPrestamos();

    expect(consulta).toHaveBeenCalledTimes(1);

    expect(consulta).toHaveBeenCalledWith('GET');

    expect(
      store.getState().biblioteca.prestamos.datos,
    ).toEqual(obtenerPrestamos());

    expect(
      store.getState().biblioteca.prestamos.cargando,
    ).toBe(false);

    expect(
      store.getState().biblioteca.prestamos.error,
    ).toBe('');
  });

  test('PRE-04: Filtra los 16 préstamos activos', async () => {
    const usuario = userEvent.setup();

    renderizarPrestamos();

    await esperarPrestamos();

    await usuario.selectOptions(
      obtenerSelector(),
      'activo',
    );

    await screen.findByText(
      '16 préstamos encontrados',
    );

    expect(obtenerSelector()).toHaveValue('activo');

    expect(obtenerTarjetas()).toHaveLength(16);

    obtenerTarjetas().forEach((tarjeta) => {
      expect(
        within(tarjeta).getByText('Activo', {
          exact: true,
        }),
      ).toBeInTheDocument();

      expect(
        within(tarjeta).queryByText('Devuelto', {
          exact: true,
        }),
      ).not.toBeInTheDocument();
    });
  });

  test('PRE-05: Filtra los 4 préstamos devueltos', async () => {
    const usuario = userEvent.setup();

    renderizarPrestamos();

    await esperarPrestamos();

    await usuario.selectOptions(
      obtenerSelector(),
      'devuelto',
    );

    await screen.findByText(
      '4 préstamos encontrados',
    );

    expect(obtenerSelector()).toHaveValue('devuelto');

    expect(obtenerTarjetas()).toHaveLength(4);

    obtenerTarjetas().forEach((tarjeta) => {
      expect(
        within(tarjeta).getByText('Devuelto', {
          exact: true,
        }),
      ).toBeInTheDocument();

      expect(
        within(tarjeta).queryByText('Activo', {
          exact: true,
        }),
      ).not.toBeInTheDocument();
    });

    expect(
      screen.getByRole('heading', {
        name: 'Harry Potter y la piedra filosofal',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Fundación',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Jane Eyre',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Crimen y castigo',
      }),
    ).toBeInTheDocument();
  });

  test('PRE-06: Restablece el listado general', async () => {
    const usuario = userEvent.setup();

    renderizarPrestamos();

    await esperarPrestamos();

    await usuario.selectOptions(
      obtenerSelector(),
      'devuelto',
    );

    await screen.findByText(
      '4 préstamos encontrados',
    );

    await usuario.selectOptions(
      obtenerSelector(),
      '',
    );

    await esperarPrestamos();

    expect(obtenerSelector()).toHaveValue('');

    expect(obtenerTarjetas()).toHaveLength(20);
  });

  test('PRE-07: Conserva el filtro almacenado en Redux', async () => {
    const usuario = userEvent.setup();

    const store = crearStore();

    const { unmount } = renderizarPrestamos(store);

    await esperarPrestamos();

    await usuario.selectOptions(
      obtenerSelector(),
      'activo',
    );

    await screen.findByText(
      '16 préstamos encontrados',
    );

    expect(
      store.getState().filtros.estadoPrestamos,
    ).toBe('activo');

    unmount();

    renderizarPrestamos(store);

    await screen.findByText(
      '16 préstamos encontrados',
    );

    expect(obtenerSelector()).toHaveValue('activo');

    expect(obtenerTarjetas()).toHaveLength(16);
  });

  test('PRE-08: Presenta la información bibliográfica', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    const tarjeta = obtenerPrimeraTarjeta();

    expect(
      tarjeta.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    expect(
      tarjeta.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument();

    expect(
      tarjeta.getByText('ISBN: 9780007458424'),
    ).toBeInTheDocument();
  });

  test('PRE-09: Identifica al usuario prestatario', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    const tarjeta = obtenerPrimeraTarjeta();

    expect(
      tarjeta.getByRole('heading', {
        name: 'Usuario prestatario',
      }),
    ).toBeInTheDocument();

    expect(
      tarjeta.getByRole('link', {
        name: 'Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1');
  });

  test('PRE-10: Presenta el género literario', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    expect(
      obtenerPrimeraTarjeta().getByText('Fantasía'),
    ).toBeInTheDocument();
  });

  test('PRE-11: Diferencia visualmente un préstamo activo', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    expect(
      obtenerPrimeraTarjeta().getByText('Activo', {
        exact: true,
      }),
    ).toHaveClass(
      'bg-amber-100',
      'text-amber-800',
    );
  });

  test('PRE-12: Diferencia visualmente un préstamo devuelto', async () => {
    const store = crearStore();

    store.dispatch(
      establecerEstadoPrestamos('devuelto'),
    );

    renderizarPrestamos(store);

    await screen.findByText(
      '4 préstamos encontrados',
    );

    expect(
      obtenerPrimeraTarjeta().getByText('Devuelto', {
        exact: true,
      }),
    ).toHaveClass(
      'bg-green-100',
      'text-green-800',
    );
  });

  test('PRE-13: Presenta la fecha de préstamo correctamente', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    const tarjeta = obtenerPrimeraTarjeta();

    expect(
      tarjeta.getByText('Fecha de préstamo'),
    ).toBeInTheDocument();

    expect(
      tarjeta.getByText('01/12/2026'),
    ).toHaveAttribute(
      'datetime',
      '2026-12-01',
    );
  });

  test('PRE-14: Presenta la fecha de devolución correctamente', async () => {
    renderizarPrestamos();

    await esperarPrestamos();

    const tarjeta = obtenerPrimeraTarjeta();

    expect(
      tarjeta.getByText('Fecha de devolución'),
    ).toBeInTheDocument();

    expect(
      tarjeta.getByText('22/12/2026'),
    ).toHaveAttribute(
      'datetime',
      '2026-12-22',
    );
  });

  test('PRE-15: Navega al detalle del usuario', async () => {
    const usuario = userEvent.setup();

    renderizarPrestamos();

    await esperarPrestamos();

    await usuario.click(
      obtenerPrimeraTarjeta().getByRole('link', {
        name: 'Camila González',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Detalle del usuario 1',
      }),
    ).toBeInTheDocument();
  });

  test('PRE-16: Navega al detalle del libro', async () => {
    const usuario = userEvent.setup();

    renderizarPrestamos();

    await esperarPrestamos();

    await usuario.click(
      obtenerPrimeraTarjeta().getByRole('link', {
        name: 'Ver detalle de El hobbit',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Detalle del libro 1',
      }),
    ).toBeInTheDocument();
  });

  test('PRE-17: Presenta el estado de carga', async () => {
    server.use(
      http.get('*/api/prestamos', async () => {
        await delay(150);

        return HttpResponse.json(
          obtenerPrestamos(),
        );
      }),
    );

    renderizarPrestamos();

    expect(
      await screen.findByText(
        'Consultando préstamos bibliotecarios...',
      ),
    ).toBeInTheDocument();

    await esperarPrestamos();

    expect(
      screen.queryByText(
        'Consultando préstamos bibliotecarios...',
      ),
    ).not.toBeInTheDocument();
  });

  test('PRE-18: Gestiona un error HTTP 503', async () => {
    server.use(
      http.get('*/api/prestamos', () => {
        return new HttpResponse(null, {
          status: 503,
        });
      }),
    );

    const { store } = renderizarPrestamos();

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent('Error HTTP 503');

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryAllByRole('article'),
    ).toHaveLength(0);

    expect(
      store.getState().biblioteca.prestamos.error,
    ).toBe('Error HTTP 503');
  });

  test('PRE-19: Recupera la consulta después de un error', async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get('*/api/prestamos', () => {
        return new HttpResponse(null, {
          status: 503,
        });
      }),
    );

    renderizarPrestamos();

    await screen.findByRole('alert');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarPrestamos();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(obtenerTarjetas()).toHaveLength(20);
  });

  test('PRE-20: Permite reintentar nuevamente tras otro error', async () => {
    const usuario = userEvent.setup();

    const consulta = jest.fn();

    server.use(
      http.get('*/api/prestamos', () => {
        consulta();

        return new HttpResponse(null, {
          status: 503,
        });
      }),
    );

    renderizarPrestamos();

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await waitFor(() => {
      expect(consulta).toHaveBeenCalledTimes(2);
    });

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent('Error HTTP 503');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarPrestamos();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();
  });

  test('PRE-21: Cancela la consulta al desmontar el componente', async () => {
    let resolverConsulta;

    const consultaPendiente = new Promise((resolve) => {
      resolverConsulta = resolve;
    });

    const consulta = jest.fn();

    server.use(
      http.get('*/api/prestamos', async () => {
        consulta();

        await consultaPendiente;

        return HttpResponse.json(
          obtenerPrestamos(),
        );
      }),
    );

    const {
      store,
      unmount,
    } = renderizarPrestamos();

    await waitFor(() => {
      expect(consulta).toHaveBeenCalledTimes(1);
    });

    expect(
      store.getState().biblioteca.prestamos.cargando,
    ).toBe(true);

    unmount();

    resolverConsulta();

    await waitFor(() => {
      expect(
        store.getState().biblioteca.prestamos.cargando,
      ).toBe(false);

      expect(
        store.getState().biblioteca.prestamos.error,
      ).toBe('');

      expect(
        store.getState().biblioteca.prestamos.datos,
      ).toEqual([]);

      expect(
        store.getState().biblioteca.prestamos.solicitudId,
      ).toBeNull();
    });
  });

  test('PRE-22: Presenta el estado vacío cuando no hay préstamos', async () => {
    server.use(
      http.get('*/api/prestamos', () => {
        return HttpResponse.json([]);
      }),
    );

    renderizarPrestamos();

    expect(
      await screen.findByText(
        '0 préstamos encontrados',
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'No se encontraron préstamos',
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Selecciona otro estado para consultar los préstamos de la biblioteca.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryAllByRole('article'),
    ).toHaveLength(0);
  });

  test('PRE-23: Presenta correctamente el contador singular', async () => {
    server.use(
      http.get('*/api/prestamos', () => {
        return HttpResponse.json(
          obtenerPrestamos().slice(0, 1),
        );
      }),
    );

    renderizarPrestamos();

    expect(
      await screen.findByText(
        '1 préstamo encontrado',
      ),
    ).toBeInTheDocument();

    expect(obtenerTarjetas()).toHaveLength(1);
  });

  test('PRE-24: Presenta correctamente el contador plural', async () => {
    server.use(
      http.get('*/api/prestamos', () => {
        return HttpResponse.json(
          obtenerPrestamos().slice(0, 2),
        );
      }),
    );

    renderizarPrestamos();

    expect(
      await screen.findByText(
        '2 préstamos encontrados',
      ),
    ).toBeInTheDocument();

    expect(obtenerTarjetas()).toHaveLength(2);
  });

  test('PRE-25: Conserva el filtro más reciente durante consultas simultáneas', async () => {
    const usuario = userEvent.setup();

    let resolverActivos;

    const consultaActivosPendiente = new Promise((resolve) => {
      resolverActivos = resolve;
    });

    const consultaActivos = jest.fn();

    server.use(
      http.get('*/api/prestamos', async ({ request }) => {
        const url = new URL(request.url);

        const estado =
          url.searchParams.get('estado') || '';

        if (estado === 'activo') {
          consultaActivos();

          await consultaActivosPendiente;
        }

        return HttpResponse.json(
          obtenerPrestamos(estado),
        );
      }),
    );

    const { store } = renderizarPrestamos();

    await esperarPrestamos();

    try {
      await usuario.selectOptions(
        obtenerSelector(),
        'activo',
      );

      await waitFor(() => {
        expect(
          consultaActivos,
        ).toHaveBeenCalledTimes(1);
      });

      await usuario.selectOptions(
        obtenerSelector(),
        'devuelto',
      );

      await screen.findByText(
        '4 préstamos encontrados',
      );

      expect(obtenerSelector()).toHaveValue(
        'devuelto',
      );

      expect(obtenerTarjetas()).toHaveLength(4);

      expect(
        store.getState().filtros.estadoPrestamos,
      ).toBe('devuelto');

      expect(
        store.getState().biblioteca.prestamos.datos,
      ).toEqual(obtenerPrestamos('devuelto'));
    } finally {
      resolverActivos();
    }

    await waitFor(() => {
      expect(
        store.getState().biblioteca.prestamos.datos,
      ).toEqual(obtenerPrestamos('devuelto'));

      expect(
        store.getState().biblioteca.prestamos.cargando,
      ).toBe(false);
    });
  });
});
