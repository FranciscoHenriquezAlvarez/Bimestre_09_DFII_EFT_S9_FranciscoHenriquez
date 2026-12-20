import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';

import App from '../App';
import { crearStore } from '../store/store';
import { CLAVE_TEMA } from '../store/temaSlice';

// Renderizar la aplicación con un almacén Redux independiente.
async function renderizarAplicacion() {
  const store = crearStore();

  const resultado = render(
    <Provider store={store}>
      <App />
    </Provider>,
  );

  // Esperar la finalización de la consulta bibliotecaria.
  await screen.findByText('Títulos en catálogo');

  return {
    ...resultado,
    store,
  };
}

// Renderizar la aplicación desde una ruta inexistente.
function renderizarRutaInexistente() {
  window.history.replaceState(
    null,
    '',
    '/ruta-inexistente',
  );

  const store = crearStore();

  const resultado = render(
    <Provider store={store}>
      <App />
    </Provider>,
  );

  return {
    ...resultado,
    store,
  };
}

describe('Lecturas para Todos: integración y tema visual', () => {
  beforeEach(() => {
    localStorage.clear();

    document.documentElement.classList.remove('dark');

    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    document.documentElement.classList.remove('dark');

    window.history.replaceState(null, '', '/');
  });

  it('Renderiza correctamente la aplicación', async () => {
    await renderizarAplicacion();

    expect(
      screen.getByRole('heading', {
        name: 'Lecturas para Todos',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('banner'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('navigation', {
        name: 'Navegación principal',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('main'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('contentinfo'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: 'Explorar catálogo',
      }),
    ).toBeInTheDocument();
  });

  it('Inicia la aplicación con el tema claro', async () => {
    const { store } = await renderizarAplicacion();

    expect(store.getState().tema.modo).toBe('claro');

    expect(
      document.documentElement,
    ).not.toHaveClass('dark');

    expect(
      localStorage.getItem(CLAVE_TEMA),
    ).toBe('claro');
  });

  it('Presenta un selector de tema accesible', async () => {
    await renderizarAplicacion();

    const boton = screen.getByRole('button', {
      name: 'Activar tema oscuro',
    });

    expect(boton).toBeInTheDocument();

    expect(boton).toHaveAttribute(
      'title',
      'Activar tema oscuro',
    );

    expect(boton).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    expect(
      boton.querySelector('svg'),
    ).toHaveAttribute('aria-hidden', 'true');

    expect(
      boton.querySelector('svg path'),
    ).toHaveAttribute(
      'd',
      'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z',
    );
  });

  it('Activa el tema oscuro mediante Redux', async () => {
    const usuario = userEvent.setup();
    const { store } = await renderizarAplicacion();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Activar tema oscuro',
      }),
    );

    expect(store.getState().tema.modo).toBe('oscuro');

    expect(
      document.documentElement,
    ).toHaveClass('dark');

    expect(
      localStorage.getItem(CLAVE_TEMA),
    ).toBe('oscuro');

    const boton = screen.getByRole('button', {
      name: 'Activar tema claro',
    });

    expect(boton).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    expect(
      boton.querySelector('svg circle'),
    ).toBeInTheDocument();
  });

  it('Permite regresar al tema claro', async () => {
    const usuario = userEvent.setup();
    const { store } = await renderizarAplicacion();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Activar tema oscuro',
      }),
    );

    await usuario.click(
      screen.getByRole('button', {
        name: 'Activar tema claro',
      }),
    );

    expect(store.getState().tema.modo).toBe('claro');

    expect(
      document.documentElement,
    ).not.toHaveClass('dark');

    expect(
      localStorage.getItem(CLAVE_TEMA),
    ).toBe('claro');
  });

  it('Recupera una preferencia de tema oscuro almacenada', async () => {
    localStorage.setItem(CLAVE_TEMA, 'oscuro');

    const { store } = await renderizarAplicacion();

    expect(store.getState().tema.modo).toBe('oscuro');

    expect(
      document.documentElement,
    ).toHaveClass('dark');

    expect(
      screen.getByRole('button', {
        name: 'Activar tema claro',
      }),
    ).toBeInTheDocument();
  });

  it('Conserva el tema al montar nuevamente la aplicación', async () => {
    const usuario = userEvent.setup();
    const primeraAplicacion = await renderizarAplicacion();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Activar tema oscuro',
      }),
    );

    primeraAplicacion.unmount();

    document.documentElement.classList.remove('dark');

    const segundaAplicacion = await renderizarAplicacion();

    expect(
      segundaAplicacion.store.getState().tema.modo,
    ).toBe('oscuro');

    expect(
      document.documentElement,
    ).toHaveClass('dark');

    expect(
      localStorage.getItem(CLAVE_TEMA),
    ).toBe('oscuro');
  });

  it('Permite cambiar el tema mediante el teclado', async () => {
    const usuario = userEvent.setup();
    const { store } = await renderizarAplicacion();

    const boton = screen.getByRole('button', {
      name: 'Activar tema oscuro',
    });

    await usuario.tab();

    expect(
      screen.getByRole('link', {
        name: 'Saltar al contenido',
      }),
    ).toHaveFocus();

    // Recorrer la identidad y los cuatro enlaces de navegación.
    for (let indice = 0; indice < 5; indice += 1) {
      await usuario.tab();
    }

    // Alcanzar el selector de tema mediante el teclado.
    await usuario.tab();

    expect(boton).toHaveFocus();

    await usuario.keyboard('{Enter}');

    expect(store.getState().tema.modo).toBe('oscuro');

    expect(
      document.documentElement,
    ).toHaveClass('dark');
  });

  it('404-01: Presenta la página 404 ante una ruta inexistente', () => {
    renderizarRutaInexistente();

    expect(
      window.location.pathname,
    ).toBe('/ruta-inexistente');

    expect(
      screen.getByRole('heading', {
        name: '404 · Página no encontrada',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Títulos en catálogo'),
    ).not.toBeInTheDocument();
  });

  it('404-02: Presenta el mensaje informativo de la página 404', () => {
    renderizarRutaInexistente();

    expect(
      screen.getByText(
        'La página que estás buscando no existe o ya no está disponible.',
      ),
    ).toBeInTheDocument();
  });

  it('404-03: Presenta el enlace para regresar al inicio', () => {
    renderizarRutaInexistente();

    const enlace = screen.getByRole('link', {
      name: 'Volver al inicio',
    });

    expect(enlace).toBeInTheDocument();

    expect(enlace).toHaveAttribute(
      'href',
      '/',
    );

    expect(enlace).toHaveAttribute(
      'data-cy',
      'volver-inicio',
    );
  });

  it('404-04: Conserva la estructura general de la aplicación', () => {
    renderizarRutaInexistente();

    expect(
      screen.getByRole('banner'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('navigation', {
        name: 'Navegación principal',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('main'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('contentinfo'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Activar tema oscuro',
      }),
    ).toBeInTheDocument();
  });

  it('404-05: Recupera la navegación hacia la página de inicio', async () => {
    const usuario = userEvent.setup();

    renderizarRutaInexistente();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Lecturas para Todos',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Títulos en catálogo'),
    ).toBeInTheDocument();

    expect(
      window.location.pathname,
    ).toBe('/');

    expect(
      screen.queryByRole('heading', {
        name: '404 · Página no encontrada',
      }),
    ).not.toBeInTheDocument();
  });
});