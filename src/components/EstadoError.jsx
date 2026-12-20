// Informar un error y permitir recuperar una consulta bibliotecaria.
export default function EstadoError({
  mensaje = 'No fue posible cargar la información.',
  onReintentar,
}) {
  return (
    <div
      role="alert"
      data-cy="estado-error"
      className="my-6 rounded-xl border border-red-200
        bg-red-50 p-6 text-red-800
        dark:border-red-900 dark:bg-red-950
        dark:text-red-200"
    >
      <div className="flex items-start gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mt-1 shrink-0"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>

        <div>
          <p className="m-0 font-bold">
            No pudimos completar la consulta
          </p>

          <p className="mb-0 mt-2 text-sm">
            {mensaje}
          </p>
        </div>
      </div>

      {onReintentar && (
        <button
          type="button"
          data-cy="reintentar"
          onClick={onReintentar}
          className="mt-4 cursor-pointer rounded-lg
            border border-red-700 bg-transparent
            px-4 py-2 font-semibold text-red-800
            hover:bg-red-100
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-red-700
            dark:border-red-400 dark:text-red-200
            dark:hover:bg-red-900
            dark:focus-visible:outline-red-400"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}