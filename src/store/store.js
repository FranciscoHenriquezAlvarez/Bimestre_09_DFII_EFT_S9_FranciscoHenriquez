import { configureStore } from '@reduxjs/toolkit';

import bibliotecaReducer from './bibliotecaSlice';
import filtrosReducer from './filtrosSlice';

import temaReducer, {
  obtenerTemaInicial,
} from './temaSlice';

// Crear el almacén global de Lecturas para Todos.
export function crearStore() {
  return configureStore({
    reducer: {
      biblioteca: bibliotecaReducer,
      filtros: filtrosReducer,
      tema: temaReducer,
    },

    preloadedState: {
      tema: {
        modo: obtenerTemaInicial(),
      },
    },
  });
}