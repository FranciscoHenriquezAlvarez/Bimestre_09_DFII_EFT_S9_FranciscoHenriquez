// Presentar la información institucional de la biblioteca.
export default function PiePagina() {
  return (
    <footer
      className="border-t border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div
        className="mx-auto max-w-7xl px-4 py-6
          text-center sm:px-6 lg:px-8"
      >
        <p
          className="m-0 font-semibold text-slate-700
            dark:text-slate-200"
        >
          © 2026 Lecturas para Todos
        </p>

        <p
          className="mb-0 mt-2 text-sm text-slate-500
            dark:text-slate-400"
        >
          Sistema de consulta bibliotecaria
        </p>
      </div>
    </footer>
  );
}