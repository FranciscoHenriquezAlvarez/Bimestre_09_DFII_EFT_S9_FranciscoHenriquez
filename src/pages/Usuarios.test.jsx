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

import Usuarios from './Usuarios';

import { crearStore } from '../store/store';
import { server } from '../mocks/server';

import {
  obtenerUsuarios,
} from '../utils/biblioteca';

// Representar el destino de navegación hacia un usuario.
function DestinoUsuario() {
  const { id } = useParams();

  return <h1>Detalle del usuario {id}</h1>;
}

// Representar el destino de navegación hacia un libro.
function DestinoLibro() {
  const { id } = useParams();

  return <h1>Detalle del libro {id}</h1>;
}

// Renderizar el listado con Redux y React Router.
function renderizarUsuarios() {
  const store = crearStore();

  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/usuarios']}>
        <Routes>
          <Route
            path="/usuarios"
            element={<Usuarios />}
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

// Esperar que finalice la consulta REST inicial.
async function esperarUsuarios() {
  await screen.findByText('10 usuarios encontrados');
}

// Obtener una tarjeta mediante el nombre del usuario.
function obtenerTarjeta(nombre) {
  return screen.getByRole('heading', {
    name: nombre,
    level: 2,
  }).closest('article');
}

// Obtener el control de búsqueda.
function obtenerBuscador() {
  return screen.getByRole('searchbox', {
    name: 'Buscar usuario',
  });
}

describe('Listado de usuarios de Lecturas para Todos', () => {
  it('USU-01: Presenta la estructura principal del listado', async () => {
    renderizarUsuarios();

    expect(
      screen.getByRole('heading', {
        name: 'Usuarios de la biblioteca',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Consulta los usuarios registrados y los libros que mantienen actualmente en préstamo.',
      ),
    ).toBeInTheDocument();

    expect(
      obtenerBuscador(),
    ).toBeInTheDocument();

    expect(
      obtenerBuscador(),
    ).toHaveAttribute(
      'placeholder',
      'Buscar por nombre',
    );

    await esperarUsuarios();
  });

  it('USU-02: Presenta los 10 usuarios registrados', async () => {
    const { store } = renderizarUsuarios();

    await esperarUsuarios();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(10);

    expect(
      store.getState().biblioteca.usuarios.datos,
    ).toHaveLength(10);

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('');

    expect(
      store.getState().biblioteca.usuarios.cargando,
    ).toBe(false);
  });

  it('USU-03: Obtiene los usuarios mediante REST', async () => {
    const consultaUsuarios = jest.fn();

    server.use(
      http.get('*/api/usuarios', ({ request }) => {
        consultaUsuarios(request.method);

        return HttpResponse.json(
          obtenerUsuarios(),
        );
      }),
    );

    const { store } = renderizarUsuarios();

    await esperarUsuarios();

    expect(
      consultaUsuarios,
    ).toHaveBeenCalledTimes(1);

    expect(
      consultaUsuarios,
    ).toHaveBeenCalledWith('GET');

    expect(
      store.getState().biblioteca.usuarios.datos,
    ).toEqual(obtenerUsuarios());
  });

  it('USU-04: Permite buscar un usuario por su nombre', async () => {
    const usuario = userEvent.setup();
    const { store } = renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      'camila',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument();

    expect(
      store.getState().filtros.busquedaUsuarios,
    ).toBe('camila');
  });

  it('USU-05: Permite buscar un usuario por su apellido', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      'rodríguez',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'Matías Rodríguez',
      }),
    ).toBeInTheDocument();
  });

  it('USU-06: Busca sin distinguir mayúsculas y minúsculas', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      'CAMILA',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument();
  });

  it('USU-07: Normaliza los espacios adicionales de la búsqueda', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      '  CaMiLa  ',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument();
  });

  it('USU-08: Presenta un estado vacío cuando no hay resultados', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      'zzz',
    );

    expect(
      screen.getByText('0 usuarios encontrados'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('No se encontraron usuarios'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Modifica la búsqueda para encontrar un usuario registrado.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();
  });

  it('USU-09: Restablece el listado al limpiar la búsqueda', async () => {
    const usuario = userEvent.setup();
    const { store } = renderizarUsuarios();

    await esperarUsuarios();

    await usuario.type(
      obtenerBuscador(),
      'camila',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    await usuario.clear(
      obtenerBuscador(),
    );

    await esperarUsuarios();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(10);

    expect(
      store.getState().filtros.busquedaUsuarios,
    ).toBe('');
  });

  it('USU-10: Presenta correctamente el singular y el plural', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    expect(
      screen.getByText('10 usuarios encontrados'),
    ).toBeInTheDocument();

    await usuario.type(
      obtenerBuscador(),
      'camila',
    );

    expect(
      screen.getByText('1 usuario encontrado'),
    ).toBeInTheDocument();

    await usuario.clear(
      obtenerBuscador(),
    );

    await usuario.type(
      obtenerBuscador(),
      'zzz',
    );

    expect(
      screen.getByText('0 usuarios encontrados'),
    ).toBeInTheDocument();
  });

  it('USU-11: Presenta la identificación del usuario registrado', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');
    const contenido = within(tarjeta);

    expect(
      contenido.getByRole('heading', {
        name: 'Camila González',
        level: 2,
      }),
    ).toBeInTheDocument();

    expect(
      contenido.getByText('Usuario registrado'),
    ).toBeInTheDocument();

    expect(
      contenido.getByRole('link', {
        name: 'Ver detalle de Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1');
  });

  it('USU-12: Identifica un usuario con préstamos activos', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');

    expect(
      within(tarjeta).getByText('Con préstamos activos'),
    ).toBeInTheDocument();

    expect(
      tarjeta.querySelector(
        '[data-cy="cantidad-prestamos-usuario"]',
      ),
    ).toHaveTextContent('2');

    expect(
      tarjeta.querySelectorAll(
        '[data-cy="prestamo-usuario"]',
      ),
    ).toHaveLength(2);
  });

  it('USU-13: Identifica un usuario sin préstamos activos', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Javier Soto');
    const contenido = within(tarjeta);

    expect(
      contenido.getByText('Sin préstamos activos'),
    ).toBeInTheDocument();

    expect(
      contenido.getByText(
        'Este usuario no tiene préstamos activos.',
      ),
    ).toBeInTheDocument();

    expect(
      tarjeta.querySelector(
        '[data-cy="cantidad-prestamos-usuario"]',
      ),
    ).toHaveTextContent('0');

    expect(
      tarjeta.querySelector(
        '[data-cy="prestamos-usuario"]',
      ),
    ).not.toBeInTheDocument();
  });

  it('USU-14: Presenta los libros actualmente en préstamo', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');
    const contenido = within(tarjeta);

    expect(
      contenido.getByRole('heading', {
        name: 'Libros en préstamo',
      }),
    ).toBeInTheDocument();

    expect(
      contenido.getByRole('link', {
        name: 'El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1');

    expect(
      contenido.getByRole('link', {
        name: 'Dune',
      }),
    ).toHaveAttribute('href', '/libros/6');

    expect(
      contenido.queryByRole('link', {
        name: 'Harry Potter y la piedra filosofal',
      }),
    ).not.toBeInTheDocument();
  });

  it('USU-15: Presenta la información bibliográfica de los préstamos', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');

    const prestamos = tarjeta.querySelectorAll(
      '[data-cy="prestamo-usuario"]',
    );

    const primerPrestamo = within(prestamos[0]);
    const segundoPrestamo = within(prestamos[1]);

    expect(
      primerPrestamo.getByRole('link', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    expect(
      primerPrestamo.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument();

    expect(
      primerPrestamo.getByText('ISBN: 9780007458424'),
    ).toBeInTheDocument();

    expect(
      segundoPrestamo.getByRole('link', {
        name: 'Dune',
      }),
    ).toBeInTheDocument();

    expect(
      segundoPrestamo.getByText('Frank Herbert'),
    ).toBeInTheDocument();

    expect(
      segundoPrestamo.getByText('ISBN: 9780441172719'),
    ).toBeInTheDocument();
  });

  it('USU-16: Presenta las fechas de préstamo y devolución', async () => {
    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');

    const prestamos = tarjeta.querySelectorAll(
      '[data-cy="prestamo-usuario"]',
    );

    expect(
      prestamos[0].querySelector(
        '[data-cy="fecha-prestamo-usuario"]',
      ),
    ).toHaveTextContent('01/12/2026');

    expect(
      prestamos[0].querySelector(
        '[data-cy="fecha-devolucion-usuario"]',
      ),
    ).toHaveTextContent('22/12/2026');

    expect(
      prestamos[1].querySelector(
        '[data-cy="fecha-prestamo-usuario"]',
      ),
    ).toHaveTextContent('03/12/2026');

    expect(
      prestamos[1].querySelector(
        '[data-cy="fecha-devolucion-usuario"]',
      ),
    ).toHaveTextContent('24/12/2026');
  });

  it('USU-17: Permite navegar hacia el detalle de un usuario', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver detalle de Camila González',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del usuario 1',
      }),
    ).toBeInTheDocument();
  });

  it('USU-18: Permite navegar hacia el detalle de un libro prestado', async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios();

    await esperarUsuarios();

    const tarjeta = obtenerTarjeta('Camila González');

    await usuario.click(
      within(tarjeta).getByRole('link', {
        name: 'El hobbit',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del libro 1',
      }),
    ).toBeInTheDocument();
  });

  it('USU-19: Presenta el estado de carga del listado', async () => {
    server.use(
      http.get('*/api/usuarios', async () => {
        await delay(150);

        return HttpResponse.json(
          obtenerUsuarios(),
        );
      }),
    );

    renderizarUsuarios();

    expect(
      screen.getByText(
        'Consultando usuarios de la biblioteca...',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    await esperarUsuarios();

    expect(
      screen.queryByText(
        'Consultando usuarios de la biblioteca...',
      ),
    ).not.toBeInTheDocument();
  });

  it('USU-20: Informa un error REST al consultar los usuarios', async () => {
    server.use(
      http.get('*/api/usuarios', () => {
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

    const { store } = renderizarUsuarios();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'Error HTTP 503',
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('Error HTTP 503');
  });

  it('USU-21: Recupera la consulta mediante Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get('*/api/usuarios', () => {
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

    const { store } = renderizarUsuarios();

    await screen.findByRole('alert');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarUsuarios();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(10);

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('');
  });

  it('USU-22: Mantiene el error ante un reintento fallido y permite recuperarse', async () => {
    const usuario = userEvent.setup();
    const consultaUsuarios = jest.fn();

    server.use(
      http.get('*/api/usuarios', async () => {
        consultaUsuarios();

        await delay(150);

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

    const { store } = renderizarUsuarios();

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    expect(
      screen.getByText(
        'Consultando usuarios de la biblioteca...',
      ),
    ).toBeInTheDocument();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'Error HTTP 503',
    );

    expect(
      consultaUsuarios,
    ).toHaveBeenCalledTimes(2);

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('Error HTTP 503');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarUsuarios();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(10);

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('');
  });

  it('USU-23: Cancela la consulta al desmontar el listado', async () => {
    let finalizarUsuarios;

    const esperaUsuarios = new Promise((resolve) => {
      finalizarUsuarios = resolve;
    });

    const consultaUsuarios = jest.fn();

    server.use(
      http.get('*/api/usuarios', async () => {
        consultaUsuarios();

        await esperaUsuarios;

        return HttpResponse.json(
          obtenerUsuarios(),
        );
      }),
    );

    const {
      store,
      unmount,
    } = renderizarUsuarios();

    await waitFor(() => {
      expect(
        consultaUsuarios,
      ).toHaveBeenCalled();
    });

    expect(
      store.getState().biblioteca.usuarios.cargando,
    ).toBe(true);

    unmount();

    finalizarUsuarios();

    await waitFor(() => {
      expect(
        store.getState().biblioteca.usuarios.cargando,
      ).toBe(false);
    });

    const {
      usuarios,
    } = store.getState().biblioteca;

    expect(usuarios.error).toBe('');
    expect(usuarios.solicitudId).toBeNull();
    expect(usuarios.datos).toEqual([]);
  });

  it('USU-24: Presenta un estado vacío cuando REST devuelve un listado vacío', async () => {
    server.use(
      http.get('*/api/usuarios', () => {
        return HttpResponse.json([]);
      }),
    );

    const { store } = renderizarUsuarios();

    await screen.findByText('0 usuarios encontrados');

    expect(
      screen.getByText('No se encontraron usuarios'),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      store.getState().biblioteca.usuarios.datos,
    ).toEqual([]);

    expect(
      store.getState().biblioteca.usuarios.error,
    ).toBe('');
  });
});