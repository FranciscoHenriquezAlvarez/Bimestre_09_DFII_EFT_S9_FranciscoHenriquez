// Presentar un indicador cuantitativo de la biblioteca.
export default function TarjetaIndicador({
  titulo,
  valor,
  descripcion,
  icono,
}) {
  return (
    <article
      data-cy="tarjeta-indicador"
      className="rounded-xl border border-slate-200
        bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0
            items-center justify-center rounded-xl
            bg-emerald-100 text-2xl
            dark:bg-emerald-950"
        >
          {icono}
        </span>

        <h3
          className="m-0 text-sm font-semibold
            text-slate-600 dark:text-slate-300"
        >
          {titulo}
        </h3>
      </div>

      <p
        data-cy="valor-indicador"
        className="mb-0 mt-4 text-3xl font-bold
          text-slate-800 dark:text-slate-100"
      >
        {valor}
      </p>

      <p
        className="mb-0 mt-2 text-sm text-slate-500
          dark:text-slate-400"
      >
        {descripcion}
      </p>
    </article>
  );
}