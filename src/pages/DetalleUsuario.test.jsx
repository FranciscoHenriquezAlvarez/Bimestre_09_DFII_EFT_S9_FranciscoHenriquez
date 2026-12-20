import {
  render,
  screen,
  within,
  cleanup,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import {
  MemoryRouter,
  Routes,
  Route,
  useParams,
} from 'react-router-dom';

import { ApolloProvider } from '@apollo/client/react';

import {
  graphql,
  HttpResponse,
  delay,
} from 'msw';

import { server } from '../mocks/server';
import { crearCliente } from '../graphql/client';
import { obtenerUsuarioPorId } from '../utils/biblioteca';

import DetalleUsuario from './DetalleUsuario';

// Presentar una ruta de destino para verificar la navegación.
function DestinoLibro() {
  const { id } = useParams();

  return <h1>Detalle del libro {id}</h1>;
}

describe('Detalle de usuarios de Lecturas para Todos', () => {
  let cliente;

  // Crear un cliente Apollo independiente para cada prueba.
  beforeEach(() => {
    cliente = crearCliente();
  });

  // Liberar los recursos utilizados durante cada prueba.
  afterEach(() => {
    cleanup();
    cliente.stop();
  });

  // Renderizar el detalle dentro de su contexto de navegación.
  function renderizarDetalle(id = '1') {
    return render(
      <ApolloProvider client={cliente}>
        <MemoryRouter initialEntries={[`/usuarios/${id}`]}>
          <Routes>
            <Route
              path="/usuarios/:id"
              element={<DetalleUsuario />}
            />

            <Route
              path="/usuarios"
              element={<h1>Usuarios de la biblioteca</h1>}
            />

            <Route
              path="/libros/:id"
              element={<DestinoLibro />}
            />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>,
    );
  }

  // Esperar la respuesta de la consulta GraphQL.
  async function esperarDetalle(nombre = 'Camila González') {
    return screen.findByRole('heading', {
      name: nombre,
    });
  }

  // Obtener el valor de un indicador bibliotecario.
  function obtenerIndicador(titulo) {
    const tarjeta = screen.getByRole('heading', {
      name: titulo,
    }).closest('article');

    return tarjeta.querySelector(
      '[data-cy="valor-indicador"]',
    );
  }

  it('DU-01: Presenta la estructura principal del detalle', async () => {
    renderizarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del usuario',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /Volver a usuarios/,
      }),
    ).toHaveAttribute('href', '/usuarios');

    await esperarDetalle();
  });

  it('DU-02: Obtiene el detalle mediante GraphQL', async () => {
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleUsuario', ({ variables }) => {
        consulta(variables);

        return HttpResponse.json({
          data: {
            usuario: obtenerUsuarioPorId(variables.id),
          },
        });
      }),
    );

    renderizarDetalle();

    await esperarDetalle();

    expect(consulta).toHaveBeenCalledWith({
      id: 1,
    });

    expect(consulta).toHaveBeenCalledTimes(1);
  });

  it('DU-03: Presenta la información del usuario', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Usuario registrado'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Con préstamos activos'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Usuario registrado en nuestra biblioteca.',
      ),
    ).toBeInTheDocument();
  });

  it('DU-04: Presenta el indicador de préstamos activos', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'Actividad bibliotecaria',
      }),
    ).toBeInTheDocument();

    expect(
      obtenerIndicador('Préstamos activos'),
    ).toHaveTextContent('2');
  });

  it('DU-05: Presenta los libros actualmente en préstamo', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const lista = screen.getByRole('list');

    expect(
      within(lista).getAllByRole('listitem'),
    ).toHaveLength(2);

    expect(
      within(lista).getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    expect(
      within(lista).getByRole('heading', {
        name: 'Dune',
      }),
    ).toBeInTheDocument();
  });

  it('DU-06: Presenta la información bibliográfica de los préstamos', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const prestamos = screen.getAllByRole('listitem');

    const hobbit = within(prestamos[0]);
    const dune = within(prestamos[1]);

    expect(
      hobbit.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument();

    expect(
      hobbit.getByText('ISBN: 9780007458424'),
    ).toBeInTheDocument();

    expect(
      hobbit.getByText('Fantasía'),
    ).toBeInTheDocument();

    expect(
      dune.getByText('Frank Herbert'),
    ).toBeInTheDocument();

    expect(
      dune.getByText('ISBN: 9780441172719'),
    ).toBeInTheDocument();

    expect(
      dune.getByText('Ciencia ficción'),
    ).toBeInTheDocument();
  });

  it('DU-07: Presenta las fechas de préstamo y devolución', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const prestamos = screen.getAllByRole('listitem');

    const hobbit = within(prestamos[0]);
    const dune = within(prestamos[1]);

    expect(
      hobbit.getByText('01/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-01');

    expect(
      hobbit.getByText('22/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-22');

    expect(
      dune.getByText('03/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-03');

    expect(
      dune.getByText('24/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-24');
  });

  it('DU-08: Identifica un usuario sin préstamos activos', async () => {
    renderizarDetalle('10');

    await esperarDetalle('Javier Soto');

    const estadoVacio = within(
      screen.getByRole('status'),
    );

    expect(
      estadoVacio.getByText('Sin préstamos activos'),
    ).toBeInTheDocument();

    expect(
      estadoVacio.getByText(
        'Actualmente este usuario no tiene libros en préstamo.',
      ),
    ).toBeInTheDocument();

    expect(
      obtenerIndicador('Préstamos activos'),
    ).toHaveTextContent('0');

    expect(
      screen.queryByRole('list'),
    ).not.toBeInTheDocument();
  });

  it('DU-09: Permite regresar al listado de usuarios', async () => {
    const usuario = userEvent.setup();

    renderizarDetalle();

    await esperarDetalle();

    await usuario.click(
      screen.getByRole('link', {
        name: /Volver a usuarios/,
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Usuarios de la biblioteca',
      }),
    ).toBeInTheDocument();
  });

  it('DU-10: Permite navegar hacia el detalle de un libro prestado', async () => {
    const usuario = userEvent.setup();

    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByRole('link', {
        name: 'Ver detalle de El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1');

    expect(
      screen.getByRole('link', {
        name: 'Ver detalle de Dune',
      }),
    ).toHaveAttribute('href', '/libros/6');

    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver detalle de El hobbit',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del libro 1',
      }),
    ).toBeInTheDocument();
  });

  it('DU-11: Informa cuando un usuario no existe', async () => {
    renderizarDetalle('999');

    expect(
      await screen.findByText('Usuario no encontrado'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'El usuario solicitado no existe en nuestra biblioteca.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Actividad bibliotecaria'),
    ).not.toBeInTheDocument();
  });

  it.each([
    'abc',
    '0',
    '-1',
    '1.5',
    '2147483648',
  ])('DU-12: Rechaza el identificador inválido %s', (id) => {
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleUsuario', () => {
        consulta();

        return HttpResponse.json({
          data: {
            usuario: null,
          },
        });
      }),
    );

    renderizarDetalle(id);

    expect(
      screen.getByText('Usuario no encontrado'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'El identificador del usuario no es válido.',
      ),
    ).toBeInTheDocument();

    expect(consulta).not.toHaveBeenCalled();
  });

  it('DU-13: Presenta el estado de carga', async () => {
    server.use(
      graphql.query('DetalleUsuario', async ({ variables }) => {
        await delay(150);

        return HttpResponse.json({
          data: {
            usuario: obtenerUsuarioPorId(variables.id),
          },
        });
      }),
    );

    renderizarDetalle();

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent(
      'Consultando detalle del usuario...',
    );

    expect(
      screen.queryByText('Actividad bibliotecaria'),
    ).not.toBeInTheDocument();

    await esperarDetalle();

    expect(
      screen.queryByRole('status'),
    ).not.toBeInTheDocument();
  });

  it('DU-14: Informa un error de GraphQL', async () => {
    server.use(
      graphql.query('DetalleUsuario', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Servicio temporalmente no disponible.',
            },
          ],
        });
      }),
    );

    renderizarDetalle();

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent(
      'No fue posible cargar el detalle del usuario.',
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Actividad bibliotecaria'),
    ).not.toBeInTheDocument();
  });

  it('DU-15: Informa un error HTTP del servicio GraphQL', async () => {
    server.use(
      graphql.query('DetalleUsuario', () => {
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

    renderizarDetalle();

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent(
      'No fue posible cargar el detalle del usuario.',
    );
  });

  it('DU-16: Recupera la consulta mediante Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      graphql.query('DetalleUsuario', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Servicio temporalmente no disponible.',
            },
          ],
        });
      }),
    );

    renderizarDetalle();

    await screen.findByRole('alert');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarDetalle();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      obtenerIndicador('Préstamos activos'),
    ).toHaveTextContent('2');
  });

  it('DU-17: Mantiene el error ante un reintento fallido y permite recuperarse', async () => {
    const usuario = userEvent.setup();
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleUsuario', async () => {
        consulta();
        await delay(150);

        return HttpResponse.json({
          errors: [
            {
              message: 'Servicio temporalmente no disponible.',
            },
          ],
        });
      }),
    );

    renderizarDetalle();

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await screen.findByRole('status');

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent(
      'No fue posible cargar el detalle del usuario.',
    );

    expect(consulta).toHaveBeenCalledTimes(2);

    expect(
      screen.queryByText('Actividad bibliotecaria'),
    ).not.toBeInTheDocument();

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarDetalle();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      obtenerIndicador('Préstamos activos'),
    ).toHaveTextContent('2');
  });
});