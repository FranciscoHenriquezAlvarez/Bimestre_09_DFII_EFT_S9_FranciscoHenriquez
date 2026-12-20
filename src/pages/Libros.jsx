import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaLibro from '../components/TarjetaLibro';

import {
  cargarGeneros,
  cargarLibros,
} from '../store/bibliotecaSlice';

import {
  establecerGenero,
  establecerBusquedaLibros,
} from '../store/filtrosSlice';

import { limpiarCache } from '../services/bibliotecaService';

// Presentar la sección de consulta del catálogo bibliotecario.
export default function Libros() {
  const dispatch = useDispatch();

  const generos = useSelector(
    (state) => state.biblioteca.generos,
  );

  const libros = useSelector(
    (state) => state.biblioteca.libros,
  );

  const {
    genero,
    busquedaLibros,
  } = useSelector(
    (state) => state.filtros,
  );

  const [intentoGeneros, setIntentoGeneros] = useState(0);
  const [intentoLibros, setIntentoLibros] = useState(0);

  // Consultar los géneros literarios disponibles.
  useEffect(() => {
    const solicitud = dispatch(cargarGeneros());

    return () => {
      solicitud.abort();
    };
  }, [dispatch, intentoGeneros]);

  // Consultar los libros según el género seleccionado.
  useEffect(() => {
    const solicitud = dispatch(cargarLibros(genero));

    return () => {
      solicitud.abort();
    };
  }, [dispatch, genero, intentoLibros]);

  // Recuperar la consulta de géneros literarios.
  function reintentarGeneros() {
    limpiarCache();

    setIntentoGeneros(
      (valor) => valor + 1,
    );
  }

  // Recuperar la consulta del catálogo.
  function reintentarLibros() {
    limpiarCache();

    setIntentoLibros(
      (valor) => valor + 1,
    );
  }

  // Normalizar el texto ingresado en el buscador.
  const busqueda = busquedaLibros
    .trim()
    .toLowerCase();

  // Aplicar la búsqueda sobre los libros consultados.
  const librosVisibles = libros.datos.filter(
    (libro) =>
      libro.titulo.toLowerCase().includes(busqueda) ||
      libro.autor.toLowerCase().includes(busqueda),
  );

  return (
    <section>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Catálogo de libros
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Explora los libros de nuestra biblioteca y consulta
        su disponibilidad según el género literario.
      </p>

      <div
        className="mt-6 grid grid-cols-1 gap-5
          rounded-xl border border-slate-200
          bg-white p-5 sm:grid-cols-2
          dark:border-slate-700 dark:bg-slate-800"
      >
        <div>
          <label
            htmlFor="buscar-libro"
            className="mb-2 block text-sm font-semibold"
          >
            Buscar libro
          </label>

          <input
            id="buscar-libro"
            name="busqueda"
            type="search"
            data-cy="buscar-libro"
            value={busquedaLibros}
            onChange={(event) => dispatch(
              establecerBusquedaLibros(
                event.target.value,
              ),
            )}
            placeholder="Buscar por título o autor"
            className="w-full rounded-lg
              border border-slate-300 bg-white
              px-4 py-3 text-sm text-slate-800
              focus-visible:outline-2
              focus-visible:outline-emerald-600
              dark:border-slate-600 dark:bg-slate-900
              dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="genero-libro"
            className="mb-2 block text-sm font-semibold"
          >
            Género literario
          </label>

          <select
            id="genero-libro"
            name="genero"
            data-cy="filtro-genero"
            value={genero}
            disabled={generos.cargando || Boolean(generos.error)}
            onChange={(event) => dispatch(
              establecerGenero(
                event.target.value,
              ),
            )}
            className="w-full rounded-lg
              border border-slate-300 bg-white
              px-4 py-3 text-sm text-slate-800
              focus-visible:outline-2
              focus-visible:outline-emerald-600
              disabled:cursor-not-allowed
              disabled:opacity-60
              dark:border-slate-600 dark:bg-slate-900
              dark:text-slate-100"
          >
            <option value="">
              Todos los géneros
            </option>

            {generos.datos.map((elemento) => (
              <option
                key={elemento}
                value={elemento}
              >
                {elemento}
              </option>
            ))}
          </select>
        </div>
      </div>

      {generos.cargando && (
        <EstadoCarga
          mensaje="Consultando géneros literarios..."
        />
      )}

      {!generos.cargando && generos.error && (
        <EstadoError
          mensaje={`No fue posible consultar los géneros: ${generos.error}`}
          onReintentar={reintentarGeneros}
        />
      )}

      {libros.cargando ? (
        <EstadoCarga
          mensaje="Consultando catálogo de libros..."
        />
      ) : libros.error ? (
        <EstadoError
          mensaje={libros.error}
          onReintentar={reintentarLibros}
        />
      ) : (
        <>
          <p
            aria-live="polite"
            data-cy="cantidad-libros"
            className="mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300"
          >
            {librosVisibles.length}{' '}
            {librosVisibles.length === 1
              ? 'libro encontrado'
              : 'libros encontrados'}
          </p>

          {librosVisibles.length === 0 ? (
            <EstadoVacio
              titulo="No se encontraron libros"
              mensaje="Modifica la búsqueda o selecciona otro género literario."
            />
          ) : (
            <div
              data-cy="catalogo-libros"
              className="mt-5 grid grid-cols-1
                gap-5 sm:grid-cols-2
                lg:grid-cols-3"
            >
              {librosVisibles.map((libro) => (
                <TarjetaLibro
                  key={libro.id}
                  libro={libro}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}