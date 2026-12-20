import { crearStore } from './store';

import {
  establecerGenero,
  establecerBusquedaLibros,
  establecerBusquedaUsuarios,
  establecerEstadoPrestamos,
  restablecerFiltros,
} from './filtrosSlice';

describe('Filtros bibliotecarios mediante Redux', () => {
  let store;

  // Crear un almacén independiente para cada prueba.
  beforeEach(() => {
    store = crearStore();
  });

  test('Inicializa los filtros sin restricciones', () => {
    expect(store.getState().filtros).toEqual({
      genero: '',
      busquedaLibros: '',
      busquedaUsuarios: '',
      estadoPrestamos: '',
    });
  });

  test('Actualiza el género literario seleccionado', () => {
    store.dispatch(
      establecerGenero('Fantasía'),
    );

    expect(
      store.getState().filtros.genero,
    ).toBe('Fantasía');
  });

  test('Actualiza la búsqueda de libros', () => {
    store.dispatch(
      establecerBusquedaLibros('Tolkien'),
    );

    expect(
      store.getState().filtros.busquedaLibros,
    ).toBe('Tolkien');
  });

  test('Actualiza la búsqueda de usuarios', () => {
    store.dispatch(
      establecerBusquedaUsuarios('Camila'),
    );

    expect(
      store.getState().filtros.busquedaUsuarios,
    ).toBe('Camila');
  });

  test('Actualiza el filtro de estado de los préstamos', () => {
    store.dispatch(
      establecerEstadoPrestamos('activo'),
    );

    expect(
      store.getState().filtros.estadoPrestamos,
    ).toBe('activo');
  });

  test('Mantiene los filtros independientes entre sí', () => {
    store.dispatch(
      establecerGenero('Misterio'),
    );

    store.dispatch(
      establecerBusquedaLibros('Agatha Christie'),
    );

    store.dispatch(
      establecerBusquedaUsuarios('Valentina'),
    );

    store.dispatch(
      establecerEstadoPrestamos('devuelto'),
    );

    expect(store.getState().filtros).toEqual({
      genero: 'Misterio',
      busquedaLibros: 'Agatha Christie',
      busquedaUsuarios: 'Valentina',
      estadoPrestamos: 'devuelto',
    });
  });

  test('Restablece todos los filtros a sus valores iniciales', () => {
    store.dispatch(
      establecerGenero('Romance'),
    );

    store.dispatch(
      establecerBusquedaLibros('Jane Austen'),
    );

    store.dispatch(
      establecerBusquedaUsuarios('Javier'),
    );

    store.dispatch(
      establecerEstadoPrestamos('activo'),
    );

    store.dispatch(
      restablecerFiltros(),
    );

    expect(store.getState().filtros).toEqual({
      genero: '',
      busquedaLibros: '',
      busquedaUsuarios: '',
      estadoPrestamos: '',
    });
  });
});