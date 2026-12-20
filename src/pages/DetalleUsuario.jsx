import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';

import { DETALLE_USUARIO } from '../graphql/queries';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaIndicador from '../components/TarjetaIndicador';

// Presentar el detalle del usuario mediante GraphQL.
export default function DetalleUsuario() {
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
  } = useQuery(DETALLE_USUARIO, {
    variables: {
      id: identificador,
    },
    skip: !identificadorValido,
  });

  // Recuperar la consulta GraphQL cuando se produce un error.
  function reintentar() {
    refetch().catch(() => {});
  }

  const usuario = data?.usuario;

  return (
    <section>
      <Link
        to="/usuarios"
        data-cy="volver-usuarios"
        className="font-semibold text-emerald-700
          dark:text-emerald-400"
      >
        ← Volver a usuarios
      </Link>

      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
        Detalle del usuario
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Consulta la información del usuario y los libros
        que mantiene actualmente en préstamo.
      </p>

      {!identificadorValido ? (
        <EstadoVacio
          titulo="Usuario no encontrado"
          mensaje="El identificador del usuario no es válido."
        />
      ) : loading ? (
        <EstadoCarga
          mensaje="Consultando detalle del usuario..."
        />
      ) : error ? (
        <EstadoError
          mensaje="No fue posible cargar el detalle del usuario."
          onReintentar={reintentar}
        />
      ) : !usuario ? (
        <EstadoVacio
          titulo="Usuario no encontrado"
          mensaje="El usuario solicitado no existe en nuestra biblioteca."
        />
      ) : (
        <div
          data-cy="detalle-usuario"
          className="mt-6 space-y-6"
        >
          <section
            aria-labelledby="nombre-detalle-usuario"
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
                Usuario registrado
              </span>

              <span
                data-cy="estado-detalle-usuario"
                className={`rounded-full px-3 py-1
                  text-xs font-semibold ${
        usuario.cantidadPrestamosActivos > 0
          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
          : 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
        }`}
              >
                {usuario.cantidadPrestamosActivos > 0
                  ? 'Con préstamos activos'
                  : 'Sin préstamos activos'}
              </span>
            </div>

            <h2
              id="nombre-detalle-usuario"
              data-cy="nombre-detalle-usuario"
              className="mb-0 mt-5 text-2xl font-bold
                sm:text-3xl"
            >
              {usuario.nombre}
            </h2>

            <p className="mb-0 mt-3 text-sm
              text-slate-600 dark:text-slate-300"
            >
              Usuario registrado en nuestra biblioteca.
            </p>
          </section>

          <section aria-labelledby="titulo-actividad-usuario">
            <h2
              id="titulo-actividad-usuario"
              className="text-2xl font-bold"
            >
              Actividad bibliotecaria
            </h2>

            <div
              data-cy="indicadores-detalle-usuario"
              className="grid grid-cols-1 gap-5
                sm:grid-cols-2 lg:grid-cols-3"
            >
              <TarjetaIndicador
                titulo="Préstamos activos"
                valor={usuario.cantidadPrestamosActivos}
                descripcion="Libros actualmente en préstamo."
                icono="📖"
              />
            </div>
          </section>

          <section
            aria-labelledby="titulo-libros-prestados"
            className="rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800"
          >
            <h2
              id="titulo-libros-prestados"
              className="m-0 text-2xl font-bold"
            >
              Libros en préstamo
            </h2>

            <p className="text-sm text-slate-600
              dark:text-slate-300"
            >
              Consulta los libros que el usuario mantiene
              actualmente en préstamo y sus fechas de devolución.
            </p>

            {usuario.prestamosActivos.length === 0 ? (
              <EstadoVacio
                titulo="Sin préstamos activos"
                mensaje="Actualmente este usuario no tiene libros en préstamo."
              />
            ) : (
              <ul
                data-cy="prestamos-detalle-usuario"
                className="mb-0 mt-5 grid list-none
                  grid-cols-1 gap-5 p-0 lg:grid-cols-2"
              >
                {usuario.prestamosActivos.map(
                  (prestamo) => (
                    <li
                      key={prestamo.id}
                      data-cy="prestamo-detalle-usuario"
                      className="flex flex-col rounded-lg
                        border border-slate-200
                        bg-slate-50 p-5
                        dark:border-slate-700
                        dark:bg-slate-900"
                    >
                      <div>
                        <span
                          className="inline-block rounded-full
                            bg-emerald-100 px-3 py-1
                            text-xs font-semibold
                            text-emerald-800
                            dark:bg-emerald-950
                            dark:text-emerald-300"
                        >
                          {prestamo.libro.genero}
                        </span>
                      </div>

                      <h3
                        data-cy="titulo-libro-prestado"
                        className="mb-0 mt-4 text-xl font-bold"
                      >
                        {prestamo.libro.titulo}
                      </h3>

                      <p
                        data-cy="autor-libro-prestado"
                        className="mb-0 mt-2 text-sm
                          text-slate-600 dark:text-slate-300"
                      >
                        {prestamo.libro.autor}
                      </p>

                      <p
                        data-cy="isbn-libro-prestado"
                        className="mb-0 mt-2 break-all text-xs
                          text-slate-500 dark:text-slate-400"
                      >
                        ISBN: {prestamo.libro.isbn}
                      </p>

                      <dl className="my-5 grid grid-cols-1
                        gap-4 sm:grid-cols-2"
                      >
                        <div>
                          <dt className="text-xs
                            text-slate-500 dark:text-slate-400"
                          >
                            Fecha de préstamo
                          </dt>

                          <dd className="m-0 mt-1 font-semibold">
                            <time
                              dateTime={prestamo.fechaPrestamo}
                              data-cy="fecha-prestamo"
                            >
                              {prestamo.fechaPrestamo
                                .split('-')
                                .reverse()
                                .join('/')}
                            </time>
                          </dd>
                        </div>

                        <div>
                          <dt className="text-xs
                            text-slate-500 dark:text-slate-400"
                          >
                            Fecha de devolución
                          </dt>

                          <dd className="m-0 mt-1 font-semibold">
                            <time
                              dateTime={prestamo.fechaDevolucion}
                              data-cy="fecha-devolucion"
                            >
                              {prestamo.fechaDevolucion
                                .split('-')
                                .reverse()
                                .join('/')}
                            </time>
                          </dd>
                        </div>
                      </dl>

                      <Link
                        to={`/libros/${prestamo.libro.id}`}
                        data-cy="ver-libro-prestado"
                        aria-label={`Ver detalle de ${prestamo.libro.titulo}`}
                        className="mt-auto block rounded-lg
                          bg-emerald-700 px-4 py-3
                          text-center text-sm font-semibold
                          text-white no-underline
                          hover:bg-emerald-800
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-emerald-600"
                      >
                        Ver detalle del libro
                      </Link>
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