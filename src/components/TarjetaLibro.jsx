import { Link } from 'react-router-dom';

// Presentar la información y disponibilidad de un libro.
export default function TarjetaLibro({ libro }) {
  const disponible = libro.ejemplaresDisponibles > 0;

  return (
    <article
      data-cy="tarjeta-libro"
      className="flex h-full flex-col rounded-xl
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
          {libro.genero}
        </span>

        <span
          data-cy="disponibilidad-libro"
          className={`rounded-full px-3 py-1
            text-xs font-semibold ${
    disponible
      ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
    }`}
        >
          {disponible
            ? 'Disponible'
            : 'Sin disponibilidad'}
        </span>
      </div>

      <h2
        data-cy="titulo-libro"
        className="mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100"
      >
        {libro.titulo}
      </h2>

      <p
        className="mb-0 mt-2 text-sm
          text-slate-600 dark:text-slate-300"
      >
        {libro.autor}
      </p>

      <p
        className="mb-0 mt-2 text-xs
          text-slate-500 dark:text-slate-400"
      >
        ISBN: {libro.isbn}
      </p>

      <dl
        className="my-5 grid grid-cols-3 gap-2
          rounded-lg bg-slate-50 p-3 text-center
          dark:bg-slate-900"
      >
        <div>
          <dt className="text-xs text-slate-600
            dark:text-slate-400"
          >
            Total
          </dt>

          <dd
            data-cy="ejemplares-totales"
            className="m-0 mt-1 text-xl font-bold"
          >
            {libro.ejemplaresTotales}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-600
            dark:text-slate-400"
          >
            Prestados
          </dt>

          <dd
            data-cy="ejemplares-prestados"
            className="m-0 mt-1 text-xl font-bold
              text-amber-700 dark:text-amber-400"
          >
            {libro.ejemplaresPrestados}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-600
            dark:text-slate-400"
          >
            Disponibles
          </dt>

          <dd
            data-cy="ejemplares-disponibles"
            className="m-0 mt-1 text-xl font-bold
              text-emerald-700 dark:text-emerald-400"
          >
            {libro.ejemplaresDisponibles}
          </dd>
        </div>
      </dl>

      <section
        aria-label="Usuarios prestatarios"
        className="mb-5"
      >
        <h3
          className="m-0 text-sm font-semibold
            text-slate-700 dark:text-slate-200"
        >
          Usuarios prestatarios
        </h3>

        {libro.usuariosPrestatarios.length === 0 ? (
          <p
            className="mb-0 mt-2 text-sm
              text-slate-500 dark:text-slate-400"
          >
            Sin préstamos activos.
          </p>
        ) : (
          <ul
            data-cy="usuarios-prestatarios"
            className="mb-0 mt-2 space-y-1
              pl-5 text-sm text-slate-600
              dark:text-slate-300"
          >
            {libro.usuariosPrestatarios.map(
              (usuario, indice) => (
                <li key={`${usuario.id}-${indice}`}>
                  <Link
                    to={`/usuarios/${usuario.id}`}
                    className="text-emerald-700
                      hover:underline
                      dark:text-emerald-400"
                  >
                    {usuario.nombre}
                  </Link>
                </li>
              ),
            )}
          </ul>
        )}
      </section>

      <Link
        to={`/libros/${libro.id}`}
        data-cy="ver-detalle-libro"
        aria-label={`Ver detalle de ${libro.titulo}`}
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