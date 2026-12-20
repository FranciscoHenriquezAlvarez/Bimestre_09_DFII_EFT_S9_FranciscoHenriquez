import { createSlice } from '@reduxjs/toolkit';

// Identificar la preferencia visual almacenada.
export const CLAVE_TEMA = 'lecturas-para-todos-tema';

// Recuperar el tema almacenado por el usuario.
export function obtenerTemaInicial() {
  const temaGuardado = localStorage.getItem(CLAVE_TEMA);

  return temaGuardado === 'oscuro'
    ? 'oscuro'
    : 'claro';
}

// Gestionar el tema visual de la aplicación.
const temaSlice = createSlice({
  name: 'tema',

  initialState: {
    modo: 'claro',
  },

  reducers: {
    establecerTema(state, action) {
      state.modo = action.payload;
    },

    alternarTema(state) {
      state.modo = state.modo === 'claro'
        ? 'oscuro'
        : 'claro';
    },
  },
});

// Exportar las acciones del tema.
export const {
  establecerTema,
  alternarTema,
} = temaSlice.actions;

// Exportar el reducer del tema.
export default temaSlice.reducer;