import { crearStore } from './store';

import temaReducer, {
  CLAVE_TEMA,
  obtenerTemaInicial,
  establecerTema,
  alternarTema,
} from './temaSlice';

describe('Tema visual mediante Redux', () => {
  test('Inicializa el reducer con el tema claro', () => {
    const estado = temaReducer(
      undefined,
      { type: 'tema/inicializar' },
    );

    expect(estado).toEqual({
      modo: 'claro',
    });
  });

  test('Utiliza el tema claro cuando no existe una preferencia', () => {
    expect(obtenerTemaInicial()).toBe('claro');

    const store = crearStore();

    expect(
      store.getState().tema.modo,
    ).toBe('claro');
  });

  test('Recupera el tema oscuro almacenado', () => {
    localStorage.setItem(
      CLAVE_TEMA,
      'oscuro',
    );

    expect(obtenerTemaInicial()).toBe('oscuro');

    const store = crearStore();

    expect(
      store.getState().tema.modo,
    ).toBe('oscuro');
  });

  test('Recupera el tema claro almacenado', () => {
    localStorage.setItem(
      CLAVE_TEMA,
      'claro',
    );

    expect(obtenerTemaInicial()).toBe('claro');

    const store = crearStore();

    expect(
      store.getState().tema.modo,
    ).toBe('claro');
  });

  test('Utiliza el tema claro ante una preferencia inválida', () => {
    localStorage.setItem(
      CLAVE_TEMA,
      'invalido',
    );

    expect(obtenerTemaInicial()).toBe('claro');

    const store = crearStore();

    expect(
      store.getState().tema.modo,
    ).toBe('claro');
  });

  test('Permite establecer directamente el tema visual', () => {
    const store = crearStore();

    store.dispatch(
      establecerTema('oscuro'),
    );

    expect(
      store.getState().tema.modo,
    ).toBe('oscuro');

    store.dispatch(
      establecerTema('claro'),
    );

    expect(
      store.getState().tema.modo,
    ).toBe('claro');
  });

  test('Alterna entre los temas claro y oscuro', () => {
    const store = crearStore();

    expect(
      store.getState().tema.modo,
    ).toBe('claro');

    store.dispatch(
      alternarTema(),
    );

    expect(
      store.getState().tema.modo,
    ).toBe('oscuro');

    store.dispatch(
      alternarTema(),
    );

    expect(
      store.getState().tema.modo,
    ).toBe('claro');
  });
});