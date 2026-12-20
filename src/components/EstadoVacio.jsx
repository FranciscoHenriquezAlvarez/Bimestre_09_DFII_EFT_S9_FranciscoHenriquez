// Informar que una consulta no contiene resultados.
export default function EstadoVacio({
  titulo = 'No se encontraron resultados',
  mensaje = 'No existe información para mostrar.',
}) {
  return (
    <div
      role="status"
      data-cy="estado-vacio"
      className="my-6 rounded-xl border border-dashed
        border-slate-300 bg-white p-8 text-center
        dark:border-slate-600 dark:bg-slate-800"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="mx-auto text-slate-400
          dark:text-slate-500"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
        <path d="M8 11h6" />
      </svg>

      <p
        className="mb-0 mt-4 text-lg font-semibold
          text-slate-700 dark:text-slate-200"
      >
        {titulo}
      </p>

      <p
        className="mb-0 mt-2 text-sm text-slate-500
          dark:text-slate-400"
      >
        {mensaje}
      </p>
    </div>
  );
}