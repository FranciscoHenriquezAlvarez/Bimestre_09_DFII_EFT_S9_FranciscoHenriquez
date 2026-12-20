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

import Libros from './Libros';

import { crearStore } from '../store/store';
import { server } from '../mocks/server';

import {
  obtenerGeneros,
  obtenerLibros,
} from '../utils/biblioteca';

// Representar el destino de navegación hacia un libro.
function DestinoLibro() {
  const { id } = useParams();

  return <h1>Detalle del libro {id}</h1>;
}

// Representar el destino de navegación hacia un usuario.
function DestinoUsuario() {
  const { id } = useParams();

  return <h1>Detalle del usuario {id}</h1>;
}

// Renderizar el catálogo con Redux y React Router.
function renderizarCatalogo() {
  const store = crearStore();

  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/libros']}>
        <Routes>
          <Route
            path="/libros"
            element={<Libros />}
          />

          <Route
            path="/libros/:id"
            element={<DestinoLibro />}
          />

          <Route
            path="/usuarios/:id"
            element={<DestinoUsuario />}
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

// Esperar que finalicen las consultas REST iniciales.
async function esperarCatalogo() {
  await screen.findByText('25 libros encontrados');

  await screen.findByRole('option', {
    name: 'Fantasía',
  });
}

// Obtener una tarjeta mediante el título del libro.
function obtenerTarjeta(titulo) {
  return screen.getByRole('heading', {
    name: titulo,
    level: 2,
  }).closest('article');
}

// Obtener el control de búsqueda.
function obtenerBuscador() {
  return screen.getByRole('searchbox', {
    name: 'Buscar libro',
  });
}

// Obtener el selector de género literario.
function obtenerSelectorGenero() {
  return screen.getByRole('combobox', {
    name: 'Género literario',
  });
}

describe('Catálogo de libros de Lecturas para Todos', () => {
  it('CAT-01: Presenta la estructura principal del catálogo', async () => {
    renderizarCatalogo();

    expect(
      screen.getByRole('heading', {
        name: 'Catálogo de libros',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      obtenerBuscador(),
    ).toBeInTheDocument();

    expect(
      obtenerSelectorGenero(),
    ).toBeInTheDocument();

    await esperarCatalogo();
  });

  it('CAT-02: Presenta los 25 libros del catálogo', async () => {
    const { store } = renderizarCatalogo();

    await esperarCatalogo();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(25);

    expect(
      store.getState().biblioteca.libros.datos,
    ).toHaveLength(25);

    expect(
      store.getState().biblioteca.libros.error,
    ).toBe('');

    expect(
      store.getState().biblioteca.libros.cargando,
    ).toBe(false);
  });

  it('CAT-03: Presenta los cinco géneros literarios', async () => {
    const { store } = renderizarCatalogo();

    await esperarCatalogo();

    const generos = [
      'Ciencia ficción',
      'Fantasía',
      'Literatura clásica',
      'Misterio',
      'Romance',
    ];

    generos.forEach((genero) => {
      expect(
        screen.getByRole('option', {
          name: genero,
        }),
      ).toBeInTheDocument();
    });

    expect(
      screen.getAllByRole('option'),
    ).toHaveLength(6);

    expect(
      store.getState().biblioteca.generos.datos,
    ).toEqual(generos);
  });

  it.each([
    ['Fantasía', 'El hobbit'],
    ['Ciencia ficción', 'Dune'],
    ['Literatura clásica', 'Don Quijote de la Mancha'],
    ['Misterio', 'Asesinato en el Orient Express'],
    ['Romance', 'Orgullo y prejuicio'],
  ])('CAT-04: Filtra los libros del género %s', async (genero, titulo) => {
    const usuario = userEvent.setup();
    const { store } = renderizarCatalogo();

    await esperarCatalogo();

    await usuario.selectOptions(
      obtenerSelectorGenero(),
      genero,
    );

    await screen.findByText('5 libros encontrados');

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(5);

    expect(
      screen.getByRole('heading', {
        name: titulo,
      }),
    ).toBeInTheDocument();

    expect(
      store.getState().filtros.genero,
    ).toBe(genero);

    expect(
      store.getState().biblioteca.libros.datos.every(
        (libro) => libro.genero === genero,
      ),
    ).toBe(true);
  });

  it('CAT-05: Permite buscar un libro por su título', async () => {
    const usuario = userEvent.setup();
    const { store } = renderizarCatalogo();

    await esperarCatalogo();

    await usuario.type(
      obtenerBuscador(),
      'hobbit',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    expect(
      store.getState().filtros.busquedaLibros,
    ).toBe('hobbit');
  });

  it('CAT-06: Permite buscar un libro por su autor', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    await usuario.type(
      obtenerBuscador(),
      'tolkien',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();
  });

  it('CAT-07: Busca sin distinguir mayúsculas y minúsculas', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    const buscador = obtenerBuscador();

    await usuario.type(
      buscador,
      'TOLKIEN',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    await usuario.clear(buscador);

    await usuario.type(
      buscador,
      '  ToLkIeN  ',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();
  });

  it('CAT-08: Combina la búsqueda con el género literario', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    await usuario.selectOptions(
      obtenerSelectorGenero(),
      'Fantasía',
    );

    await screen.findByText('5 libros encontrados');

    await usuario.type(
      obtenerBuscador(),
      'hobbit',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument();

    await usuario.selectOptions(
      obtenerSelectorGenero(),
      'Misterio',
    );

    await screen.findByText('0 libros encontrados');

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();
  });

  it('CAT-09: Presenta un estado vacío cuando no hay resultados', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    await usuario.type(
      obtenerBuscador(),
      'zz',
    );

    expect(
      screen.getByText('0 libros encontrados'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('No se encontraron libros'),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Modifica la búsqueda o selecciona otro género literario.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();
  });

  it('CAT-10: Restablece el catálogo al limpiar los filtros', async () => {
    const usuario = userEvent.setup();
    const { store } = renderizarCatalogo();

    await esperarCatalogo();

    await usuario.selectOptions(
      obtenerSelectorGenero(),
      'Fantasía',
    );

    await screen.findByText('5 libros encontrados');

    await usuario.type(
      obtenerBuscador(),
      'hobbit',
    );

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(1);

    await usuario.clear(
      obtenerBuscador(),
    );

    await usuario.selectOptions(
      obtenerSelectorGenero(),
      '',
    );

    await esperarCatalogo();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(25);

    expect(
      store.getState().filtros.genero,
    ).toBe('');

    expect(
      store.getState().filtros.busquedaLibros,
    ).toBe('');
  });

  it('CAT-11: Presenta los datos bibliográficos y ejemplares', async () => {
    renderizarCatalogo();

    await esperarCatalogo();

    const tarjeta = obtenerTarjeta('El hobbit');
    const contenido = within(tarjeta);

    expect(
      contenido.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument();

    expect(
      contenido.getByText('ISBN: 9780007458424'),
    ).toBeInTheDocument();

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-totales"]',
      ),
    ).toHaveTextContent('4');

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-prestados"]',
      ),
    ).toHaveTextContent('2');

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-disponibles"]',
      ),
    ).toHaveTextContent('2');

    expect(
      contenido.getByText('Disponible'),
    ).toBeInTheDocument();
  });

  it('CAT-12: Identifica un libro sin disponibilidad', async () => {
    renderizarCatalogo();

    await esperarCatalogo();

    const tarjeta = obtenerTarjeta(
      'La historia interminable',
    );

    expect(
      within(tarjeta).getByText('Sin disponibilidad'),
    ).toBeInTheDocument();

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-totales"]',
      ),
    ).toHaveTextContent('2');

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-prestados"]',
      ),
    ).toHaveTextContent('2');

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-disponibles"]',
      ),
    ).toHaveTextContent('0');
  });

  it('CAT-13: Identifica un libro sin préstamos activos', async () => {
    renderizarCatalogo();

    await esperarCatalogo();

    const tarjeta = obtenerTarjeta(
      'Harry Potter y la piedra filosofal',
    );

    expect(
      within(tarjeta).getByText('Sin préstamos activos.'),
    ).toBeInTheDocument();

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-prestados"]',
      ),
    ).toHaveTextContent('0');

    expect(
      tarjeta.querySelector(
        '[data-cy="ejemplares-disponibles"]',
      ),
    ).toHaveTextContent('5');
  });

  it('CAT-14: Presenta los usuarios prestatarios del libro', async () => {
    renderizarCatalogo();

    await esperarCatalogo();

    const tarjeta = obtenerTarjeta('El hobbit');
    const contenido = within(tarjeta);

    expect(
      contenido.getByRole('link', {
        name: 'Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1');

    expect(
      contenido.getByRole('link', {
        name: 'Matías Rodríguez',
      }),
    ).toHaveAttribute('href', '/usuarios/2');

    expect(
      contenido.getAllByRole('listitem'),
    ).toHaveLength(2);
  });

  it('CAT-15: Permite navegar hacia el detalle de un libro', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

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

  it('CAT-16: Permite navegar hacia el detalle de un usuario', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    const tarjeta = obtenerTarjeta('El hobbit');

    await usuario.click(
      within(tarjeta).getByRole('link', {
        name: 'Camila González',
      }),
    );

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del usuario 1',
      }),
    ).toBeInTheDocument();
  });

  it('CAT-17: Presenta el estado de carga de géneros', async () => {
    server.use(
      http.get('*/api/generos', async () => {
        await delay(150);

        return HttpResponse.json(
          obtenerGeneros(),
        );
      }),
    );

    renderizarCatalogo();

    expect(
      screen.getByText(
        'Consultando géneros literarios...',
      ),
    ).toBeInTheDocument();

    expect(
      obtenerSelectorGenero(),
    ).toBeDisabled();

    await esperarCatalogo();

    expect(
      obtenerSelectorGenero(),
    ).toBeEnabled();

    expect(
      screen.queryByText(
        'Consultando géneros literarios...',
      ),
    ).not.toBeInTheDocument();
  });

  it('CAT-18: Presenta el estado de carga del catálogo', async () => {
    server.use(
      http.get('*/api/libros', async () => {
        await delay(150);

        return HttpResponse.json(
          obtenerLibros(),
        );
      }),
    );

    renderizarCatalogo();

    expect(
      screen.getByText(
        'Consultando catálogo de libros...',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    await esperarCatalogo();

    expect(
      screen.queryByText(
        'Consultando catálogo de libros...',
      ),
    ).not.toBeInTheDocument();
  });

  it('CAT-19: Informa un error REST al consultar los géneros', async () => {
    server.use(
      http.get('*/api/generos', () => {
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

    const { store } = renderizarCatalogo();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No fue posible consultar los géneros: Error HTTP 503',
    );

    expect(
      obtenerSelectorGenero(),
    ).toBeDisabled();

    expect(
      store.getState().biblioteca.generos.error,
    ).toBe('Error HTTP 503');

    // Confirmar que el catálogo permanece disponible.
    await screen.findByText('25 libros encontrados');
  });

  it('CAT-20: Recupera la consulta de géneros mediante Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get('*/api/generos', () => {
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

    const { store } = renderizarCatalogo();

    await screen.findByRole('alert');

    await screen.findByText('25 libros encontrados');

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarCatalogo();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      obtenerSelectorGenero(),
    ).toBeEnabled();

    expect(
      store.getState().biblioteca.generos.error,
    ).toBe('');
  });

  it('CAT-21: Informa un error REST al consultar los libros', async () => {
    server.use(
      http.get('*/api/libros', () => {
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

    const { store } = renderizarCatalogo();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'Error HTTP 503',
    );

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument();

    expect(
      store.getState().biblioteca.libros.error,
    ).toBe('Error HTTP 503');

    // Confirmar que los géneros permanecen disponibles.
    await screen.findByRole('option', {
      name: 'Fantasía',
    });
  });

  it('CAT-22: Recupera la consulta de libros mediante Reintentar', async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get('*/api/libros', () => {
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

    const { store } = renderizarCatalogo();

    await screen.findByRole('alert');

    await screen.findByRole('option', {
      name: 'Fantasía',
    });

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    await esperarCatalogo();

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument();

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(25);

    expect(
      store.getState().biblioteca.libros.error,
    ).toBe('');
  });

  it('CAT-23: Cancela las consultas al desmontar el catálogo', async () => {
    let finalizarGeneros;
    let finalizarLibros;

    const esperaGeneros = new Promise((resolve) => {
      finalizarGeneros = resolve;
    });

    const esperaLibros = new Promise((resolve) => {
      finalizarLibros = resolve;
    });

    const consultaGeneros = jest.fn();
    const consultaLibros = jest.fn();

    server.use(
      http.get('*/api/generos', async () => {
        consultaGeneros();

        await esperaGeneros;

        return HttpResponse.json(
          obtenerGeneros(),
        );
      }),

      http.get('*/api/libros', async () => {
        consultaLibros();

        await esperaLibros;

        return HttpResponse.json(
          obtenerLibros(),
        );
      }),
    );

    const {
      store,
      unmount,
    } = renderizarCatalogo();

    await waitFor(() => {
      expect(consultaGeneros).toHaveBeenCalled();
      expect(consultaLibros).toHaveBeenCalled();
    });

    expect(
      store.getState().biblioteca.generos.cargando,
    ).toBe(true);

    expect(
      store.getState().biblioteca.libros.cargando,
    ).toBe(true);

    unmount();

    finalizarGeneros();
    finalizarLibros();

    await waitFor(() => {
      expect(
        store.getState().biblioteca.generos.cargando,
      ).toBe(false);

      expect(
        store.getState().biblioteca.libros.cargando,
      ).toBe(false);
    });

    const {
      generos,
      libros,
    } = store.getState().biblioteca;

    expect(generos.error).toBe('');
    expect(libros.error).toBe('');

    expect(generos.solicitudId).toBeNull();
    expect(libros.solicitudId).toBeNull();

    expect(generos.datos).toEqual([]);
    expect(libros.datos).toEqual([]);
  });

  it('CAT-24: Presenta correctamente el singular y el plural', async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo();

    await esperarCatalogo();

    expect(
      screen.getByText('25 libros encontrados'),
    ).toBeInTheDocument();

    await usuario.type(
      obtenerBuscador(),
      'hobbit',
    );

    expect(
      screen.getByText('1 libro encontrado'),
    ).toBeInTheDocument();

    await usuario.clear(
      obtenerBuscador(),
    );

    await usuario.type(
      obtenerBuscador(),
      'zz',
    );

    expect(
      screen.getByText('0 libros encontrados'),
    ).toBeInTheDocument();
  });
});