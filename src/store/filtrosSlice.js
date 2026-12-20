import { createSlice } from '@reduxjs/toolkit';

// Definir los valores iniciales de los filtros bibliotecarios.
const estadoInicial = {
  genero: '',
  busquedaLibros: '',
  busquedaUsuarios: '',
  estadoPrestamos: '',
};

// Gestionar los filtros compartidos de la aplicación.
const filtrosSlice = createSlice({
  name: 'filtros',

  initialState: estadoInicial,

  reducers: {
    establecerGenero(state, action) {
      state.genero = action.payload;
    },

    establecerBusquedaLibros(state, action) {
      state.busquedaLibros = action.payload;
    },

    establecerBusquedaUsuarios(state, action) {
      state.busquedaUsuarios = action.payload;
    },

    establecerEstadoPrestamos(state, action) {
      state.estadoPrestamos = action.payload;
    },

    restablecerFiltros() {
      return { ...estadoInicial };
    },
  },
});

// Exportar las acciones de los filtros.
export const {
  establecerGenero,
  establecerBusquedaLibros,
  establecerBusquedaUsuarios,
  establecerEstadoPrestamos,
  restablecerFiltros,
} = filtrosSlice.actions;

// Exportar el reducer de los filtros.
export default filtrosSlice.reducer;