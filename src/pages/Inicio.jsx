import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaIndicador from '../components/TarjetaIndicador';

import { cargarResumen } from '../store/bibliotecaSlice';
import { limpiarCache } from '../services/bibliotecaService';

// Presentar la página principal de la biblioteca.
export default function Inicio() {
  const dispatch = useDispatch();

  const {
    datos: resumen,
    cargando,
    error,
  } = useSelector(
    (state) => state.biblioteca.resumen,
  );

  const [intento, setIntento] = useState(0);

  // Consultar los indicadores al ingresar a la página.
  useEffect(() => {
    const solicitud = dispatch(cargarResumen());

    return () => {
      solicitud.abort();
    };
  }, [dispatch, intento]);

  // Recuperar la consulta después de un error.
  function reintentar() {
    limpiarCache();
    setIntento((valor) => valor + 1);
  }

  return (
    <section>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Lecturas para Todos
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Sistema de consulta bibliotecaria
      </p>

      <p className="text-slate-600 dark:text-slate-300">
        Consulta nuestro catálogo de libros, conoce su
        disponibilidad y revisa los préstamos bibliotecarios.
      </p>

      <div className="mt-6 flex flex-wrap gap-4">
        <Link
          to="/libros"
          data-cy="explorar-libros"
          className="rounded-lg bg-emerald-700 px-5 py-3
            font-semibold text-white no-underline
            hover:bg-emerald-800"
        >
          Explorar catálogo
        </Link>

        <Link
          to="/usuarios"
          data-cy="consultar-usuarios"
          className="rounded-lg border border-emerald-700
            px-5 py-3 font-semibold text-emerald-700
            no-underline hover:bg-emerald-50
            dark:border-emerald-400 dark:text-emerald-400
            dark:hover:bg-slate-800"
        >
          Consultar usuarios
        </Link>
      </div>

      <section
        aria-labelledby="titulo-indicadores"
        className="mt-12"
      >
        <h2
          id="titulo-indicadores"
          className="text-2xl font-bold"
        >
          Nuestra biblioteca en cifras
        </h2>

        <p className="text-slate-600 dark:text-slate-300">
          Conoce la disponibilidad de nuestra colección
          y la actividad de los usuarios.
        </p>

        {cargando && (
          <EstadoCarga
            mensaje="Consultando indicadores bibliotecarios..."
          />
        )}

        {!cargando && error && (
          <EstadoError
            mensaje={error}
            onReintentar={reintentar}
          />
        )}

        {!cargando && !error && !resumen && (
          <EstadoVacio
            titulo="Indicadores no disponibles"
            mensaje="No hay información bibliotecaria para mostrar."
          />
        )}

        {!cargando && !error && resumen && (
          <div
            data-cy="indicadores-biblioteca"
            className="mt-6 grid grid-cols-1 gap-5
              sm:grid-cols-2 lg:grid-cols-3
              xl:grid-cols-4"
          >
            <TarjetaIndicador
              titulo="Títulos en catálogo"
              valor={resumen.totalLibros}
              descripcion="Libros diferentes en nuestra colección."
              icono="📚"
            />

            <TarjetaIndicador
              titulo="Géneros literarios"
              valor={resumen.totalGeneros}
              descripcion="Categorías disponibles para explorar."
              icono="📖"
            />

            <TarjetaIndicador
              titulo="Ejemplares totales"
              valor={resumen.ejemplaresTotales}
              descripcion="Total de ejemplares de la biblioteca."
              icono="📦"
            />

            <TarjetaIndicador
              titulo="Ejemplares disponibles"
              valor={resumen.ejemplaresDisponibles}
              descripcion="Ejemplares disponibles para préstamo."
              icono="✅"
            />

            <TarjetaIndicador
              titulo="Ejemplares prestados"
              valor={resumen.ejemplaresPrestados}
              descripcion="Ejemplares actualmente en préstamo."
              icono="📕"
            />

            <TarjetaIndicador
              titulo="Usuarios registrados"
              valor={resumen.totalUsuarios}
              descripcion="Personas registradas en la biblioteca."
              icono="👥"
            />

            <TarjetaIndicador
              titulo="Usuarios con préstamos"
              valor={resumen.usuariosConPrestamos}
              descripcion="Usuarios con préstamos activos."
              icono="👤"
            />

            <TarjetaIndicador
              titulo="Títulos sin disponibilidad"
              valor={resumen.librosSinDisponibilidad}
              descripcion="Libros con todos sus ejemplares prestados."
              icono="⏳"
            />
          </div>
        )}
      </section>
    </section>
  );
}