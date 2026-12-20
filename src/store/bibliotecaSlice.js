import {
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';

import {
  obtenerGeneros,
  obtenerLibros,
  obtenerUsuarios,
  obtenerPrestamos,
  obtenerResumenBiblioteca,
} from '../services/bibliotecaService';

// Consultar los géneros literarios.
export const cargarGeneros = createAsyncThunk(
  'biblioteca/cargarGeneros',
  async (_, { signal }) => {
    return obtenerGeneros(signal);
  },
);

// Consultar el catálogo y aplicar el filtro por género.
export const cargarLibros = createAsyncThunk(
  'biblioteca/cargarLibros',
  async (genero = '', { signal }) => {
    return obtenerLibros(genero, signal);
  },
);

// Consultar los usuarios registrados.
export const cargarUsuarios = createAsyncThunk(
  'biblioteca/cargarUsuarios',
  async (_, { signal }) => {
    return obtenerUsuarios(signal);
  },
);

// Consultar los préstamos y aplicar el filtro por estado.
export const cargarPrestamos = createAsyncThunk(
  'biblioteca/cargarPrestamos',
  async (estado = '', { signal }) => {
    return obtenerPrestamos(estado, signal);
  },
);

// Consultar los indicadores generales de la biblioteca.
export const cargarResumen = createAsyncThunk(
  'biblioteca/cargarResumen',
  async (_, { signal }) => {
    return obtenerResumenBiblioteca(signal);
  },
);

// Crear el estado inicial de un recurso bibliotecario.
function crearEstadoRecurso(datos) {
  return {
    datos,
    cargando: false,
    error: '',
    solicitudId: null,
  };
}

// Definir el estado inicial de la biblioteca.
const estadoInicial = {
  generos: crearEstadoRecurso([]),
  libros: crearEstadoRecurso([]),
  usuarios: crearEstadoRecurso([]),
  prestamos: crearEstadoRecurso([]),
  resumen: crearEstadoRecurso(null),
};

// Registrar los estados de una consulta asíncrona.
function registrarConsulta(builder, consulta, recurso) {
  builder
    .addCase(consulta.pending, (state, action) => {
      state[recurso].cargando = true;
      state[recurso].error = '';
      state[recurso].solicitudId = action.meta.requestId;
    })

    .addCase(consulta.fulfilled, (state, action) => {
      if (
        state[recurso].solicitudId !== action.meta.requestId
      ) {
        return;
      }

      state[recurso].datos = action.payload;
      state[recurso].cargando = false;
      state[recurso].error = '';
      state[recurso].solicitudId = null;
    })

    .addCase(consulta.rejected, (state, action) => {
      if (
        state[recurso].solicitudId !== action.meta.requestId
      ) {
        return;
      }

      state[recurso].cargando = false;
      state[recurso].solicitudId = null;

      if (action.meta.aborted) {
        return;
      }

      state[recurso].error =
        action.error.message || 'No fue posible cargar los datos.';
    });
}

// Gestionar los datos bibliotecarios mediante Redux.
const bibliotecaSlice = createSlice({
  name: 'biblioteca',

  initialState: estadoInicial,

  reducers: {},

  extraReducers: (builder) => {
    registrarConsulta(
      builder,
      cargarGeneros,
      'generos',
    );

    registrarConsulta(
      builder,
      cargarLibros,
      'libros',
    );

    registrarConsulta(
      builder,
      cargarUsuarios,
      'usuarios',
    );

    registrarConsulta(
      builder,
      cargarPrestamos,
      'prestamos',
    );

    registrarConsulta(
      builder,
      cargarResumen,
      'resumen',
    );
  },
});

// Exportar el reducer bibliotecario.
export default bibliotecaSlice.reducer;