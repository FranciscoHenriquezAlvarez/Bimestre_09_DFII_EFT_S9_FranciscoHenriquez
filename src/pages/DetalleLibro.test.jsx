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
import { obtenerLibroPorId } from '../utils/biblioteca';

import DetalleLibro from './DetalleLibro';

// Presentar una ruta de destino para verificar la navegación.
function DestinoUsuario() {
  const { id } = useParams();

  return <h1>Detalle del usuario {id}</h1>;
}

describe('Detalle de libros de Lecturas para Todos', () => {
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
        <MemoryRouter initialEntries={[`/libros/${id}`]}>
          <Routes>
            <Route
              path="/libros/:id"
              element={<DetalleLibro />}
            />

            <Route
              path="/libros"
              element={<h1>Catálogo de libros</h1>}
            />

            <Route
              path="/usuarios/:id"
              element={<DestinoUsuario />}
            />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>,
    );
  }

  // Esperar la respuesta de la consulta GraphQL.
  async function esperarDetalle(titulo = 'El hobbit') {
    return screen.findByRole('heading', {
      name: titulo,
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

  it('DET-01: Presenta la estructura principal del detalle', async () => {
    renderizarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del libro',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /Volver al catálogo/,
      }),
    ).toHaveAttribute('href', '/libros');

    await esperarDetalle();
  });

  it('DET-02: Obtiene el detalle mediante GraphQL', async () => {
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleLibro', ({ variables }) => {
        consulta(variables);

        return HttpResponse.json({
          data: {
            libro: obtenerLibroPorId(variables.id),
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

  it('DET-03: Presenta la información bibliográfica', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('9780007458424'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Fantasía'),
    ).toBeInTheDocument();
  });

  it('DET-04: Presenta los indicadores de disponibilidad', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      obtenerIndicador('Ejemplares totales'),
    ).toHaveTextContent('4');

    expect(
      obtenerIndicador('Ejemplares prestados'),
    ).toHaveTextContent('2');

    expect(
      obtenerIndicador('Ejemplares disponibles'),
    ).toHaveTextContent('2');

    expect(
      screen.getByText('Disponible'),
    ).toBeInTheDocument();
  });

  it('DET-05: Identifica un libro sin disponibilidad', async () => {
    renderizarDetalle('4');

    await esperarDetalle('La historia interminable');

    expect(
      screen.getByText('Sin disponibilidad'),
    ).toBeInTheDocument();

    expect(
      obtenerIndicador('Ejemplares totales'),
    ).toHaveTextContent('2');

    expect(
      obtenerIndicador('Ejemplares prestados'),
    ).toHaveTextContent('2');

    expect(
      obtenerIndicador('Ejemplares disponibles'),
    ).toHaveTextContent('0');
  });

  it('DET-06: Identifica un libro sin préstamos activos', async () => {
    renderizarDetalle('2');

    await esperarDetalle(
      'Harry Potter y la piedra filosofal',
    );

    expect(
      screen.getByText('Sin préstamos activos'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Actualmente ningún usuario tiene este libro en préstamo.',
      ),
    ).toBeInTheDocument();

    expect(
      obtenerIndicador('Ejemplares prestados'),
    ).toHaveTextContent('0');

    expect(
      obtenerIndicador('Ejemplares disponibles'),
    ).toHaveTextContent('5');

    expect(
      screen.queryByRole('list'),
    ).not.toBeInTheDocument();
  });

  it('DET-07: Presenta los usuarios prestatarios', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const lista = screen.getByRole('list');

    expect(
      within(lista).getAllByRole('listitem'),
    ).toHaveLength(2);

    expect(
      within(lista).getByRole('link', {
        name: 'Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1');

    expect(
      within(lista).getByRole('link', {
        name: 'Matías Rodríguez',
      }),
    ).toHaveAttribute('href', '/usuarios/2');
  });

  it('DET-08: Presenta las fechas de préstamo y devolución', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const prestatarios = screen.getAllByRole('listitem');

    const camila = within(prestatarios[0]);
    const matias = within(prestatarios[1]);

    expect(
      camila.getByText('01/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-01');

    expect(
      camila.getByText('22/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-22');

    expect(
      matias.getByText('02/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-02');

    expect(
      matias.getByText('23/12/2026'),
    ).toHaveAttribute('datetime', '2026-12-23');
  });

  it('DET-09: Permite regresar al catálogo', async () => {
    const usuario = userEvent.setup();

    renderizarDetalle();

    await esperarDetalle();

    await usuario.click(
      screen.getByRole('link', {
        name: /Volver al catálogo/,
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Catálogo de libros',
      }),
    ).toBeInTheDocument();
  });

  it('DET-10: Permite navegar hacia un usuario prestatario', async () => {
    const usuario = userEvent.setup();

    renderizarDetalle();

    await esperarDetalle();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Camila González',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del usuario 1',
      }),
    ).toBeInTheDocument();
  });

  it('DET-11: Informa cuando un libro no existe', async () => {
    renderizarDetalle('999');

    expect(
      await screen.findByText('Libro no encontrado'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'El libro solicitado no existe en nuestro catálogo.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Disponibilidad de ejemplares'),
    ).not.toBeInTheDocument();
  });

  it.each([
    'abc',
    '0',
    '-1',
    '1.5',
    '2147483648',
  ])('DET-12: Rechaza el identificador inválido %s', (id) => {
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleLibro', () => {
        consulta();

        return HttpResponse.json({
          data: {
            libro: null,
          },
        });
      }),
    );

    renderizarDetalle(id);

    expect(
      screen.getByText('Libro no encontrado'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'El identificador del libro no es válido.',
      ),
    ).toBeInTheDocument();

    expect(consulta).not.toHaveBeenCalled();
  });

  it('DET-13: Presenta el estado de carga', async () => {
    server.use(
      graphql.query('DetalleLibro', async ({ variables }) => {
        await delay(150);

        return HttpResponse.json({
          data: {
            libro: obtenerLibroPorId(variables.id),
          },
        });
      }),
    );

    renderizarDetalle();

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent(
      'Consultando detalle del libro...',
    );

    expect(
      screen.queryByText('Disponibilidad de ejemplares'),
    ).not.toBeInTheDocument();

    await esperarDetalle();

    expect(
      screen.queryByRole('status'),
    ).not.toBeInTheDocument();
  });

  it('DET-14: Informa un error de GraphQL', async () => {
    server.use(
      graphql.query('DetalleLibro', () => {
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
      'No fue posible cargar el detalle del libro.',
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Disponibilidad de ejemplares'),
    ).not.toBeInTheDocument();
  });

  it('DET-15: Informa un error HTTP del servicio GraphQL', async () => {
    server.use(
      graphql.query('DetalleLibro', () => {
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
      'No fue posible cargar el detalle del libro.',
    );
  });

  it('DET-16: Recupera la consulta mediante Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      graphql.query('DetalleLibro', () => {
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
      obtenerIndicador('Ejemplares disponibles'),
    ).toHaveTextContent('2');
  });

  it('DET-17: Mantiene el error ante un reintento fallido y permite recuperarse', async () => {
    const usuario = userEvent.setup();
    const consulta = jest.fn();

    server.use(
      graphql.query('DetalleLibro', async () => {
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
      'No fue posible cargar el detalle del libro.',
    );

    expect(consulta).toHaveBeenCalledTimes(2);

    expect(
      screen.queryByText('Disponibilidad de ejemplares'),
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
      obtenerIndicador('Ejemplares disponibles'),
    ).toHaveTextContent('2');
  });
});