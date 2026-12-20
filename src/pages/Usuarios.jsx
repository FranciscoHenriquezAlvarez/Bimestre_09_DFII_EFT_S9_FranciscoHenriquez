import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaUsuario from '../components/TarjetaUsuario';

import {
  cargarUsuarios,
} from '../store/bibliotecaSlice';

import {
  establecerBusquedaUsuarios,
} from '../store/filtrosSlice';

import { limpiarCache } from '../services/bibliotecaService';

// Presentar la sección de consulta de usuarios de la biblioteca.
export default function Usuarios() {
  const dispatch = useDispatch();

  const usuarios = useSelector(
    (state) => state.biblioteca.usuarios,
  );

  const busquedaUsuarios = useSelector(
    (state) => state.filtros.busquedaUsuarios,
  );

  const [intentoUsuarios, setIntentoUsuarios] = useState(0);

  // Consultar los usuarios registrados en la biblioteca.
  useEffect(() => {
    const solicitud = dispatch(cargarUsuarios());

    return () => {
      solicitud.abort();
    };
  }, [dispatch, intentoUsuarios]);

  // Recuperar la consulta de usuarios.
  function reintentarUsuarios() {
    limpiarCache();

    setIntentoUsuarios(
      (valor) => valor + 1,
    );
  }

  // Normalizar el texto ingresado en el buscador.
  const busqueda = busquedaUsuarios
    .trim()
    .toLowerCase();

  // Aplicar la búsqueda sobre los usuarios consultados.
  const usuariosVisibles = usuarios.datos.filter(
    (usuario) =>
      usuario.nombre.toLowerCase().includes(busqueda),
  );

  return (
    <section>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Usuarios de la biblioteca
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Consulta los usuarios registrados y los libros
        que mantienen actualmente en préstamo.
      </p>

      <div
        className="mt-6 rounded-xl border
          border-slate-200 bg-white p-5
          dark:border-slate-700 dark:bg-slate-800"
      >
        <label
          htmlFor="buscar-usuario"
          className="mb-2 block text-sm font-semibold"
        >
          Buscar usuario
        </label>

        <input
          id="buscar-usuario"
          name="busqueda"
          type="search"
          data-cy="buscar-usuario"
          value={busquedaUsuarios}
          onChange={(event) => dispatch(
            establecerBusquedaUsuarios(
              event.target.value,
            ),
          )}
          placeholder="Buscar por nombre"
          className="w-full rounded-lg
            border border-slate-300 bg-white
            px-4 py-3 text-sm text-slate-800
            focus-visible:outline-2
            focus-visible:outline-emerald-600
            dark:border-slate-600 dark:bg-slate-900
            dark:text-slate-100"
        />
      </div>

      {usuarios.cargando ? (
        <EstadoCarga
          mensaje="Consultando usuarios de la biblioteca..."
        />
      ) : usuarios.error ? (
        <EstadoError
          mensaje={usuarios.error}
          onReintentar={reintentarUsuarios}
        />
      ) : (
        <>
          <p
            aria-live="polite"
            data-cy="cantidad-usuarios"
            className="mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300"
          >
            {usuariosVisibles.length}{' '}
            {usuariosVisibles.length === 1
              ? 'usuario encontrado'
              : 'usuarios encontrados'}
          </p>

          {usuariosVisibles.length === 0 ? (
            <EstadoVacio
              titulo="No se encontraron usuarios"
              mensaje="Modifica la búsqueda para encontrar un usuario registrado."
            />
          ) : (
            <div
              data-cy="catalogo-usuarios"
              className="mt-5 grid grid-cols-1
                gap-5 lg:grid-cols-2"
            >
              {usuariosVisibles.map((usuario) => (
                <TarjetaUsuario
                  key={usuario.id}
                  usuario={usuario}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}