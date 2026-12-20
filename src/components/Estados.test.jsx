import {
  render,
  screen,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import EstadoCarga from './EstadoCarga';
import EstadoError from './EstadoError';
import EstadoVacio from './EstadoVacio';

describe('Componente EstadoCarga', () => {
  it('Presenta el mensaje de carga predeterminado', () => {
    render(<EstadoCarga />);

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent(
      'Cargando información...',
    );
  });

  it('Presenta un mensaje de carga personalizado', () => {
    render(
      <EstadoCarga
        mensaje="Consultando catálogo..."
      />,
    );

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent(
      'Consultando catálogo...',
    );
  });

  it('Informa el estado de carga de forma accesible', () => {
    render(<EstadoCarga />);

    const estado = screen.getByRole('status');

    expect(estado).toHaveAttribute(
      'aria-live',
      'polite',
    );

    expect(
      estado.querySelector('[aria-hidden="true"]'),
    ).toBeInTheDocument();
  });
});

describe('Componente EstadoError', () => {
  it('Presenta el mensaje de error predeterminado', () => {
    render(<EstadoError />);

    const alerta = screen.getByRole('alert');

    expect(alerta).toHaveTextContent(
      'No pudimos completar la consulta',
    );

    expect(alerta).toHaveTextContent(
      'No fue posible cargar la información.',
    );
  });

  it('Presenta un mensaje de error personalizado', () => {
    render(
      <EstadoError
        mensaje="Error HTTP 503"
      />,
    );

    expect(
      screen.getByRole('alert'),
    ).toHaveTextContent(
      'Error HTTP 503',
    );
  });

  it('No presenta el botón cuando no existe una acción de recuperación', () => {
    render(<EstadoError />);

    expect(
      screen.queryByRole('button', {
        name: 'Reintentar',
      }),
    ).not.toBeInTheDocument();
  });

  it('Presenta el botón cuando existe una acción de recuperación', () => {
    const reintentar = jest.fn();

    render(
      <EstadoError
        onReintentar={reintentar}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();
  });

  it('Ejecuta la acción de recuperación al presionar Reintentar', async () => {
    const usuario = userEvent.setup();
    const reintentar = jest.fn();

    render(
      <EstadoError
        mensaje="Error HTTP 503"
        onReintentar={reintentar}
      />,
    );

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    );

    expect(reintentar).toHaveBeenCalledTimes(1);
  });
});

describe('Componente EstadoVacio', () => {
  it('Presenta el título y mensaje predeterminados', () => {
    render(<EstadoVacio />);

    const estado = screen.getByRole('status');

    expect(estado).toHaveTextContent(
      'No se encontraron resultados',
    );

    expect(estado).toHaveTextContent(
      'No existe información para mostrar.',
    );
  });

  it('Presenta un título y mensaje personalizados', () => {
    render(
      <EstadoVacio
        titulo="No hay libros disponibles"
        mensaje="Selecciona otro género literario."
      />,
    );

    const estado = screen.getByRole('status');

    expect(estado).toHaveTextContent(
      'No hay libros disponibles',
    );

    expect(estado).toHaveTextContent(
      'Selecciona otro género literario.',
    );
  });

  it('Presenta un título personalizado con el mensaje predeterminado', () => {
    render(
      <EstadoVacio
        titulo="Catálogo vacío"
      />,
    );

    const estado = screen.getByRole('status');

    expect(estado).toHaveTextContent(
      'Catálogo vacío',
    );

    expect(estado).toHaveTextContent(
      'No existe información para mostrar.',
    );
  });

  it('Presenta el título predeterminado con un mensaje personalizado', () => {
    render(
      <EstadoVacio
        mensaje="Modifica los filtros de búsqueda."
      />,
    );

    const estado = screen.getByRole('status');

    expect(estado).toHaveTextContent(
      'No se encontraron resultados',
    );

    expect(estado).toHaveTextContent(
      'Modifica los filtros de búsqueda.',
    );
  });
});