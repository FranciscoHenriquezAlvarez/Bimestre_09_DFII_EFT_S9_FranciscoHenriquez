import { useDispatch, useSelector } from 'react-redux';

import { alternarTema } from '../store/temaSlice';

// Permitir el cambio accesible entre los temas claro y oscuro.
export default function SelectorTema() {
  const dispatch = useDispatch();

  const modo = useSelector(
    (state) => state.tema.modo,
  );

  const oscuro = modo === 'oscuro';

  return (
    <button
      type="button"
      data-cy="alternar-tema"
      aria-label={
        oscuro
          ? 'Activar tema claro'
          : 'Activar tema oscuro'
      }
      title={
        oscuro
          ? 'Activar tema claro'
          : 'Activar tema oscuro'
      }
      aria-pressed={oscuro}
      onClick={() => dispatch(alternarTema())}
      className="flex h-11 w-11 shrink-0 cursor-pointer
        items-center justify-center rounded-full
        border border-slate-300 bg-slate-100
        text-slate-700 transition-colors
        hover:bg-slate-200
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-emerald-600
        dark:border-slate-600 dark:bg-slate-700
        dark:text-amber-300 dark:hover:bg-slate-600"
    >
      {oscuro ? (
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
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m4.93 4.93 1.42 1.42" />
          <path d="m17.65 17.65 1.42 1.42" />
          <path d="m4.93 19.07 1.42-1.42" />
          <path d="m17.65 6.35 1.42-1.42" />
        </svg>
      ) : (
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
        >
          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
        </svg>
      )}
    </button>
  );
}