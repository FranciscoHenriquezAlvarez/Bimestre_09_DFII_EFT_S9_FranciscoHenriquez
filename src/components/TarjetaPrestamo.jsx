import { Link } from 'react-router-dom';

// Presentar la información de un préstamo bibliotecario.
export default function TarjetaPrestamo({ prestamo }) {
  const estaActivo = prestamo.estado === 'activo';

  return (
    <article
      data-cy="tarjeta-prestamo"
      className="flex h-full min-w-0 flex-col rounded-xl
        border border-slate-200 bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div
        className="flex flex-wrap items-center
          justify-between gap-2"
      >
        <span
          className="rounded-full bg-slate-100
            px-3 py-1 text-xs font-semibold
            text-slate-700 dark:bg-slate-900
            dark:text-slate-300"
        >
          {prestamo.libro.genero}
        </span>

        <span
          data-cy="estado-prestamo"
          className={`rounded-full px-3 py-1
            text-xs font-semibold ${
    estaActivo
      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
      : 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
    }`}
        >
          {estaActivo ? 'Activo' : 'Devuelto'}
        </span>
      </div>

      <h2
        data-cy="titulo-libro-prestamo"
        className="mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100"
      >
        {prestamo.libro.titulo}
      </h2>

      <p
        data-cy="autor-libro-prestamo"
        className="mb-0 mt-2 text-sm
          text-slate-600 dark:text-slate-300"
      >
        {prestamo.libro.autor}
      </p>

      <p
        data-cy="isbn-libro-prestamo"
        className="mb-0 mt-2 text-xs
          text-slate-500 dark:text-slate-400"
      >
        ISBN: {prestamo.libro.isbn}
      </p>

      <section
        aria-label="Usuario prestatario"
        className="mt-5 rounded-lg bg-slate-50
          p-4 dark:bg-slate-900"
      >
        <h3
          className="m-0 text-sm font-semibold
            text-slate-600 dark:text-slate-300"
        >
          Usuario prestatario
        </h3>

        <Link
          to={`/usuarios/${prestamo.usuario.id}`}
          data-cy="usuario-prestamo"
          className="mt-2 block font-semibold
            text-emerald-700 hover:underline
            dark:text-emerald-400"
        >
          {prestamo.usuario.nombre}
        </Link>
      </section>

      <dl
        className="my-5 grid grid-cols-1 gap-4
          rounded-lg border border-slate-200
          bg-slate-50 p-4 sm:grid-cols-2
          dark:border-slate-700 dark:bg-slate-900"
      >
        <div>
          <dt
            className="text-xs text-slate-500
              dark:text-slate-400"
          >
            Fecha de préstamo
          </dt>

          <dd
            data-cy="fecha-prestamo"
            className="m-0 mt-1 text-sm font-semibold"
          >
            <time dateTime={prestamo.fechaPrestamo}>
              {prestamo.fechaPrestamo
                .split('-')
                .reverse()
                .join('/')}
            </time>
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
            data-cy="fecha-devolucion"
            className="m-0 mt-1 text-sm font-semibold"
          >
            <time dateTime={prestamo.fechaDevolucion}>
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
        data-cy="ver-libro-prestamo"
        aria-label={`Ver detalle de ${prestamo.libro.titulo}`}
        className="mt-auto block rounded-lg
          bg-emerald-700 px-4 py-3 text-center
          text-sm font-semibold text-white
          no-underline hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600"
      >
        Ver detalle del libro
      </Link>
    </article>
  );
}