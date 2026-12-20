import {
  render,
  screen,
  waitFor,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';

import {
  MemoryRouter,
  Routes,
  Route,
} from 'react-router-dom';

import {
  http,
  HttpResponse,
  delay,
} from 'msw';

import Inicio from './Inicio';

import { crearStore } from '../store/store';
import { server } from '../mocks/server';

// Renderizar la página con Redux y React Router.
function renderizarInicio() {
  const store = crearStore();

  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route
            path="/"
            element={<Inicio />}
          />

          <Route
            path="/libros"
            element={<h1>Catálogo de libros</h1>}
          />

          <Route
            path="/usuarios"
            element={<h1>Consulta de usuarios</h1>}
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

// Esperar que finalice la consulta de indicadores.
async function esperarIndicadores() {
  await screen.findByText('Títulos en catálogo');
}

describe('Página de inicio de Lecturas para Todos', () => {
  it('Presenta la información principal de la biblioteca', async () => {
    renderizarInicio();

    expect(
      screen.getByRole('heading', {
        name: 'Lecturas para Todos',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Sistema de consulta bibliotecaria',
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Nuestra biblioteca en cifras',
        level: 2,
      }),
    ).toBeInTheDocument();

    await esperarIndicadores();
  });

  it('Presenta los ocho indicadores bibliotecarios', async () => {
    renderizarInicio();

    await esperarIndicadores();

    const indicadores = [
      'Títulos en catálogo',
      'Géneros literarios',
      'Ejemplares totales',
      'Ejemplares disponibles',
      'Ejemplares prestados',
      'Usuarios registrados',
      'Usuarios con préstamos',
      'Títulos sin disponibilidad',
    ];

    indicadores.forEach((titulo) => {
      expect(
        screen.getByText(titulo),
      ).toBeInTheDocument();
    });
  });

  it('Presenta los valores correctos de los indicadores', async () => {
    renderizarInicio();

    await esperarIndicadores();

    const valores = [
      '25',
      '5',
      '85',
      '69',
      '16',
      '10',
      '8',
      '3',
    ];

    valores.forEach((valor) => {
      expect(
        screen.getByText(valor, {
          exact: true,
        }),
      ).toBeInTheDocument();
    });
  });

  it('Almacena el resumen bibliotecario en Redux', async () => {
    const { store } = renderizarInicio();

    await esperarIndicadores();

    const resumen = store.getState().biblioteca.resumen;

    expect(resumen.datos).toEqual({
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

    expect(resumen.cargando).toBe(false);
    expect(resumen.error).toBe('');
    expect(resumen.solicitudId).toBeNull();
  });

  it('Presenta el estado de carga durante la consulta REST', async () => {
    server.use(
      http.get('*/api/resumen', async () => {
        await delay(150);

        return HttpResponse.json({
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
      }),
    );

    renderizarInicio();

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent(
      'Consultando indicadores bibliotecarios...',
    );

    expect(
      screen.queryByText('Títulos en catálogo'),
    ).not.toBeInTheDocument();

    await esperarIndicadores();

    expect(
      screen.queryByText(
        'Consultando indicadores bibliotecarios...',
      ),
    ).not.toBeInTheDocument();
  });

  it('Informa un error cuando falla la consulta REST', async () => {
    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json(
          {
            mensaje: 'Servicio no disponible.',
          },
          {
            status: 503,
          },
        );
      }),
    );

    const { store } = renderizarInicio();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No pudimos completar la consulta',
    );

    expect(alerta).toHaveTextContent(
      'Error HTTP 503',
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Títulos en catálogo'),
    ).not.toBeInTheDocument();

    expect(
      store.getState().biblioteca.resumen.error,
    ).toBe('Error HTTP 503');
  });

  it('Recupera los indicadores mediante el botón Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json(
          {
            mensaje: 'Servicio no disponible.',
          },
          {
            status: 503,
          },
        );
      }),
    );

    const { store } = renderizarInicio();

    await screen.findByRole('alert');

    // Restablecer la respuesta REST original.
    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarIndicadores();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      screen.getByText('69', {
        exact: true,
      }),
    ).toBeInTheDocument();

    expect(
      store.getState().biblioteca.resumen.error,
    ).toBe('');

    expect(
      store.getState().biblioteca.resumen.cargando,
    ).toBe(false);
  });

  it('Informa un error cuando la respuesta REST es inválida', async () => {
    server.use(
      http.get('*/api/resumen', () => {
        return HttpResponse.json(null);
      }),
    );

    renderizarInicio();

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent('Respuesta inválida');

    expect(
      screen.queryByText('Títulos en catálogo'),
    ).not.toBeInTheDocument();
  });

  it('Permite navegar hacia el catálogo de libros', async () => {
    const usuario = userEvent.setup();

    renderizarInicio();

    await esperarIndicadores();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar catálogo',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Catálogo de libros',
      }),
    ).toBeInTheDocument();
  });

  it('Permite navegar hacia la consulta de usuarios', async () => {
    const usuario = userEvent.setup();

    renderizarInicio();

    await esperarIndicadores();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Consultar usuarios',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Consulta de usuarios',
      }),
    ).toBeInTheDocument();
  });

  it('Cancela la consulta al desmontar la página', async () => {
    server.use(
      http.get('*/api/resumen', async () => {
        await delay(150);

        return HttpResponse.json({
          totalLibros: 25,
        });
      }),
    );

    const {
      store,
      unmount,
    } = renderizarInicio();

    expect(
      store.getState().biblioteca.resumen.cargando,
    ).toBe(true);

    unmount();

    await waitFor(() => {
      expect(
        store.getState().biblioteca.resumen.cargando,
      ).toBe(false);
    });

    expect(
      store.getState().biblioteca.resumen.error,
    ).toBe('');

    expect(
      store.getState().biblioteca.resumen.solicitudId,
    ).toBeNull();

    expect(
      store.getState().biblioteca.resumen.datos,
    ).toBeNull();

    // Permitir que finalice la solicitud REST compartida.
    await waitFor(() => {
      expect(
        store.getState().biblioteca.resumen.cargando,
      ).toBe(false);
    });
  });
});