import { Link } from 'react-router-dom';

// Informar al usuario cuando la ruta solicitada no existe.
export default function NotFound() {
  return (
    <section
      className="mx-auto max-w-xl rounded-2xl
        border border-slate-200 bg-white p-8
        text-center shadow-sm sm:p-12
        dark:border-slate-700 dark:bg-slate-800"
    >
      <span
        className="text-6xl"
        aria-hidden="true"
      >
        📖
      </span>

      <p
        className="mb-0 mt-4 text-6xl font-bold
          text-emerald-700 dark:text-emerald-400"
        aria-hidden="true"
      >
        404
      </p>

      <h1
        className="mt-4 text-3xl font-bold
          text-slate-800 dark:text-slate-100"
      >
        404 · Página no encontrada
      </h1>

      <p
        className="mt-4 text-slate-600
          dark:text-slate-300"
      >
        La página que estás buscando no existe
        o ya no está disponible.
      </p>

      <Link
        to="/"
        data-cy="volver-inicio"
        className="mt-6 inline-flex items-center
          justify-center rounded-lg bg-emerald-700
          px-6 py-3 font-semibold text-white
          no-underline transition-colors
          hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600"
      >
        Volver al inicio
      </Link>
    </section>
  );
}