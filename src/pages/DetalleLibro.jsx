import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';

import { DETALLE_LIBRO } from '../graphql/queries';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaIndicador from '../components/TarjetaIndicador';

// Presentar el detalle bibliográfico mediante GraphQL.
export default function DetalleLibro() {
  const { id } = useParams();

  const identificador = Number(id);

  const identificadorValido =
    Number.isInteger(identificador) &&
    identificador > 0 &&
    identificador <= 2147483647;

  const {
    data,
    loading,
    error,
    refetch,
  } = useQuery(DETALLE_LIBRO, {
    variables: {
      id: identificador,
    },
    skip: !identificadorValido,
  });

  // Recuperar la consulta GraphQL cuando se produce un error.
  function reintentar() {
    refetch().catch(() => {});
  }

  const libro = data?.libro;

  return (
    <section>
      <Link
        to="/libros"
        data-cy="volver-libros"
        className="font-semibold text-emerald-700
          dark:text-emerald-400"
      >
        ← Volver al catálogo
      </Link>

      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
        Detalle del libro
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Consulta la información bibliográfica, disponibilidad
        y préstamos activos de este título.
      </p>

      {!identificadorValido ? (
        <EstadoVacio
          titulo="Libro no encontrado"
          mensaje="El identificador del libro no es válido."
        />
      ) : loading ? (
        <EstadoCarga
          mensaje="Consultando detalle del libro..."
        />
      ) : error ? (
        <EstadoError
          mensaje="No fue posible cargar el detalle del libro."
          onReintentar={reintentar}
        />
      ) : !libro ? (
        <EstadoVacio
          titulo="Libro no encontrado"
          mensaje="El libro solicitado no existe en nuestro catálogo."
        />
      ) : (
        <div
          data-cy="detalle-libro"
          className="mt-6 space-y-6"
        >
          <section
            aria-labelledby="titulo-detalle-libro"
            className="rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="rounded-full bg-emerald-100
                  px-3 py-1 text-xs font-semibold
                  text-emerald-800 dark:bg-emerald-950
                  dark:text-emerald-300"
              >
                {libro.genero}
              </span>

              <span
                data-cy="disponibilidad-detalle-libro"
                className={`rounded-full px-3 py-1
                  text-xs font-semibold ${
        libro.ejemplaresDisponibles > 0
          ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
        }`}
              >
                {libro.ejemplaresDisponibles > 0
                  ? 'Disponible'
                  : 'Sin disponibilidad'}
              </span>
            </div>

            <h2
              id="titulo-detalle-libro"
              data-cy="titulo-detalle-libro"
              className="mb-0 mt-5 text-2xl font-bold
                sm:text-3xl"
            >
              {libro.titulo}
            </h2>

            <dl className="mb-0 mt-5 grid grid-cols-1
              gap-4 sm:grid-cols-2"
            >
              <div>
                <dt className="text-sm text-slate-500
                  dark:text-slate-400"
                >
                  Autor
                </dt>

                <dd
                  data-cy="autor-detalle-libro"
                  className="m-0 mt-1 font-semibold"
                >
                  {libro.autor}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500
                  dark:text-slate-400"
                >
                  ISBN
                </dt>

                <dd
                  data-cy="isbn-detalle-libro"
                  className="m-0 mt-1 break-all font-semibold"
                >
                  {libro.isbn}
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="titulo-disponibilidad">
            <h2
              id="titulo-disponibilidad"
              className="text-2xl font-bold"
            >
              Disponibilidad de ejemplares
            </h2>

            <div
              data-cy="indicadores-detalle-libro"
              className="grid grid-cols-1 gap-5
                sm:grid-cols-3"
            >
              <TarjetaIndicador
                titulo="Ejemplares totales"
                valor={libro.ejemplaresTotales}
                descripcion="Ejemplares registrados en la biblioteca."
                icono="📚"
              />

              <TarjetaIndicador
                titulo="Ejemplares prestados"
                valor={libro.ejemplaresPrestados}
                descripcion="Ejemplares con préstamos activos."
                icono="📖"
              />

              <TarjetaIndicador
                titulo="Ejemplares disponibles"
                valor={libro.ejemplaresDisponibles}
                descripcion="Ejemplares disponibles para préstamo."
                icono="✅"
              />
            </div>
          </section>

          <section
            aria-labelledby="titulo-prestatarios"
            className="rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800"
          >
            <h2
              id="titulo-prestatarios"
              className="m-0 text-2xl font-bold"
            >
              Usuarios prestatarios
            </h2>

            <p className="text-sm text-slate-600
              dark:text-slate-300"
            >
              Usuarios que actualmente tienen un ejemplar
              de este libro en préstamo.
            </p>

            {libro.usuariosPrestatarios.length === 0 ? (
              <EstadoVacio
                titulo="Sin préstamos activos"
                mensaje="Actualmente ningún usuario tiene este libro en préstamo."
              />
            ) : (
              <ul
                data-cy="prestatarios-detalle-libro"
                className="mb-0 mt-5 list-none space-y-4 p-0"
              >
                {libro.usuariosPrestatarios.map(
                  (usuario, indice) => (
                    <li
                      key={`${usuario.id}-${indice}`}
                      data-cy="prestatario-detalle-libro"
                      className="grid grid-cols-1 gap-4
                        rounded-lg border border-slate-200
                        bg-slate-50 p-4 sm:grid-cols-3
                        dark:border-slate-700
                        dark:bg-slate-900"
                    >
                      <div>
                        <p className="m-0 text-xs
                          text-slate-500 dark:text-slate-400"
                        >
                          Usuario
                        </p>

                        <Link
                          to={`/usuarios/${usuario.id}`}
                          data-cy="ver-usuario-prestatario"
                          className="mt-1 inline-block
                            font-semibold text-emerald-700
                            dark:text-emerald-400"
                        >
                          {usuario.nombre}
                        </Link>
                      </div>

                      <div>
                        <p className="m-0 text-xs
                          text-slate-500 dark:text-slate-400"
                        >
                          Fecha de préstamo
                        </p>

                        <time
                          dateTime={usuario.fechaPrestamo}
                          data-cy="fecha-prestamo"
                          className="mt-1 block font-semibold"
                        >
                          {usuario.fechaPrestamo
                            .split('-')
                            .reverse()
                            .join('/')}
                        </time>
                      </div>

                      <div>
                        <p className="m-0 text-xs
                          text-slate-500 dark:text-slate-400"
                        >
                          Fecha de devolución
                        </p>

                        <time
                          dateTime={usuario.fechaDevolucion}
                          data-cy="fecha-devolucion"
                          className="mt-1 block font-semibold"
                        >
                          {usuario.fechaDevolucion
                            .split('-')
                            .reverse()
                            .join('/')}
                        </time>
                      </div>
                    </li>
                  ),
                )}
              </ul>
            )}
          </section>
        </div>
      )}
    </section>
  );
}