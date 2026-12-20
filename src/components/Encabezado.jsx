import { NavLink } from 'react-router-dom';

import SelectorTema from './SelectorTema';

// Definir los estilos de los enlaces según la ruta activa.
function clasesEnlace({ isActive }) {
  const base = 'rounded-lg px-4 py-2 text-sm font-semibold '
    + 'no-underline transition-colors '
    + 'focus-visible:outline-2 '
    + 'focus-visible:outline-offset-2 '
    + 'focus-visible:outline-emerald-600';

  return isActive
    ? `${base} bg-emerald-100 text-emerald-800
        dark:bg-emerald-950 dark:text-emerald-300`
    : `${base} text-slate-600 hover:bg-slate-100
        hover:text-slate-900 dark:text-slate-300
        dark:hover:bg-slate-700 dark:hover:text-white`;
}

// Presentar la identidad y la navegación principal de la biblioteca.
export default function Encabezado() {
  return (
    <header
      className="border-b border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div
        className="mx-auto flex max-w-7xl flex-wrap
          items-center justify-between gap-4 px-4 py-4
          sm:px-6 lg:px-8"
      >
        <NavLink
          to="/"
          className="flex items-center gap-3
            text-slate-800 no-underline
            dark:text-slate-100"
        >
          <span
            className="text-3xl"
            aria-hidden="true"
          >
            📚
          </span>

          <div>
            <span className="block text-lg font-bold">
              Lecturas para Todos
            </span>

            <span
              className="block text-xs text-slate-500
                dark:text-slate-400"
            >
              Biblioteca virtual
            </span>
          </div>
        </NavLink>

        <nav
          aria-label="Navegación principal"
          className="order-3 flex w-full flex-wrap
            items-center justify-center gap-2
            lg:order-0 lg:w-auto"
        >
          <NavLink
            end
            to="/"
            data-cy="nav-inicio"
            className={clasesEnlace}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/libros"
            data-cy="nav-libros"
            className={clasesEnlace}
          >
            Libros
          </NavLink>

          <NavLink
            to="/usuarios"
            data-cy="nav-usuarios"
            className={clasesEnlace}
          >
            Usuarios
          </NavLink>

          <NavLink
            to="/prestamos"
            data-cy="nav-prestamos"
            className={clasesEnlace}
          >
            Préstamos
          </NavLink>
        </nav>

        <SelectorTema />
      </div>
    </header>
  );
}