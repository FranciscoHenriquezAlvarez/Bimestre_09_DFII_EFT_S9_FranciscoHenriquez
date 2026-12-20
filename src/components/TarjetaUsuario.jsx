import { Link } from 'react-router-dom';

// Presentar la información y los préstamos activos de un usuario.
export default function TarjetaUsuario({ usuario }) {
  const tienePrestamos = usuario.cantidadPrestamosActivos > 0;

  return (
    <article
      data-cy="tarjeta-usuario"
      className="flex h-full min-w-0 flex-col rounded-xl
        border border-slate-200 bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="flex flex-wrap items-center
        justify-between gap-2"
      >
        <span
          className="rounded-full bg-emerald-100
            px-3 py-1 text-xs font-semibold
            text-emerald-800 dark:bg-emerald-950
            dark:text-emerald-300"
        >
          Usuario registrado
        </span>

        <span
          data-cy="estado-usuario"
          className={`rounded-full px-3 py-1
            text-xs font-semibold ${
    tienePrestamos
      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
      : 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
    }`}
        >
          {tienePrestamos
            ? 'Con préstamos activos'
            : 'Sin préstamos activos'}
        </span>
      </div>

      <h2
        data-cy="nombre-usuario"
        className="mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100"
      >
        {usuario.nombre}
      </h2>

      <dl
        className="my-5 rounded-lg bg-slate-50
          p-4 dark:bg-slate-900"
      >
        <div className="flex items-center
          justify-between gap-3"
        >
          <dt
            className="text-sm font-semibold
              text-slate-600 dark:text-slate-300"
          >
            Préstamos activos
          </dt>

          <dd
            data-cy="cantidad-prestamos-usuario"
            className="m-0 text-2xl font-bold
              text-emerald-700 dark:text-emerald-400"
          >
            {usuario.cantidadPrestamosActivos}
          </dd>
        </div>
      </dl>

      <section
        aria-label="Libros en préstamo"
        className="mb-5"
      >
        <h3
          className="m-0 text-sm font-semibold
            text-slate-700 dark:text-slate-200"
        >
          Libros en préstamo
        </h3>

        {usuario.prestamosActivos.length === 0 ? (
          <p
            className="mb-0 mt-3 text-sm
              text-slate-500 dark:text-slate-400"
          >
            Este usuario no tiene préstamos activos.
          </p>
        ) : (
          <div
            data-cy="prestamos-usuario"
            className="mt-3 space-y-3"
          >
            {usuario.prestamosActivos.map((prestamo) => (
              <div
                key={prestamo.id}
                data-cy="prestamo-usuario"
                className="rounded-lg border
                  border-slate-200 bg-slate-50 p-4
                  dark:border-slate-700 dark:bg-slate-900"
              >
                <Link
                  to={`/libros/${prestamo.libro.id}`}
                  data-cy="libro-prestado-usuario"
                  className="font-semibold
                    text-emerald-700 hover:underline
                    dark:text-emerald-400"
                >
                  {prestamo.libro.titulo}
                </Link>

                <p
                  className="mb-0 mt-2 text-sm
                    text-slate-600 dark:text-slate-300"
                >
                  {prestamo.libro.autor}
                </p>

                <p
                  className="mb-0 mt-2 text-xs
                    text-slate-500 dark:text-slate-400"
                >
                  ISBN: {prestamo.libro.isbn}
                </p>

                <dl
                  className="mb-0 mt-4 grid
                    grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <div>
                    <dt
                      className="text-xs text-slate-500
                        dark:text-slate-400"
                    >
                      Fecha de préstamo
                    </dt>

                    <dd
                      data-cy="fecha-prestamo-usuario"
                      className="m-0 mt-1 text-sm
                        font-semibold"
                    >
                      {prestamo.fechaPrestamo
                        .split('-')
                        .reverse()
                        .join('/')}
                    </dd>
                  </div>

                  <div>
                    <dt
                      className="text-xs text-slate-500
                        dark:text-slate-400"
                    >
                      Fecha de devolución
                    </dt>

                    <dd
                      data-cy="fecha-devolucion-usuario"
                      className="m-0 mt-1 text-sm
                        font-semibold"
                    >
                      {prestamo.fechaDevolucion
                        .split('-')
                        .reverse()
                        .join('/')}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        )}
      </section>

      <Link
        to={`/usuarios/${usuario.id}`}
        data-cy="ver-detalle-usuario"
        aria-label={`Ver detalle de ${usuario.nombre}`}
        className="mt-auto block rounded-lg
          bg-emerald-700 px-4 py-3 text-center
          text-sm font-semibold text-white
          no-underline hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600"
      >
        Ver detalle
      </Link>
    </article>
  );
}