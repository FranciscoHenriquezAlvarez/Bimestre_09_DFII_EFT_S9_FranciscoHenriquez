// Informar el estado de carga de una consulta bibliotecaria.
export default function EstadoCarga({
  mensaje = 'Cargando información...',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-cy="estado-carga"
      className="my-6 flex items-center justify-center
        gap-3 rounded-xl border border-slate-200
        bg-white px-6 py-8 text-slate-600
        dark:border-slate-700 dark:bg-slate-800
        dark:text-slate-300"
    >
      <span
        aria-hidden="true"
        className="h-6 w-6 shrink-0 animate-spin
          rounded-full border-2 border-slate-300
          border-t-emerald-700
          motion-reduce:animate-none
          dark:border-slate-600
          dark:border-t-emerald-400"
      />

      <span className="font-medium">
        {mensaje}
      </span>
    </div>
  );
}