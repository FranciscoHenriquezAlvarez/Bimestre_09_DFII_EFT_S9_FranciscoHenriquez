import {
  BrowserRouter,
  Route,
  Routes,
} from 'react-router-dom';

import Encabezado from './components/Encabezado';
import PiePagina from './components/PiePagina';
import SincronizadorTema from './components/SincronizadorTema';

import Inicio from './pages/Inicio';
import Libros from './pages/Libros';
import DetalleLibro from './pages/DetalleLibro';
import Usuarios from './pages/Usuarios';
import DetalleUsuario from './pages/DetalleUsuario';
import Prestamos from './pages/Prestamos';
import NotFound from './pages/NotFound';

// Presentar la estructura general y las rutas de la biblioteca.
function AppContenido() {
  return (
    <>
      <SincronizadorTema />

      <div
        className="flex min-h-screen flex-col
          bg-slate-100 text-slate-800
          dark:bg-slate-950 dark:text-slate-100"
      >
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only
            focus:fixed focus:left-4 focus:top-4
            focus:z-50 focus:rounded-lg
            focus:bg-emerald-700 focus:px-4
            focus:py-3 focus:font-semibold
            focus:text-white"
        >
          Saltar al contenido
        </a>

        <Encabezado />

        <main
          id="contenido"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl
            flex-1 px-4 py-8 sm:px-6
            lg:px-8 lg:py-10"
        >
          <Routes>
            <Route
              path="/"
              element={<Inicio />}
            />

            <Route
              path="/libros"
              element={<Libros />}
            />

            <Route
              path="/libros/:id"
              element={<DetalleLibro />}
            />

            <Route
              path="/usuarios"
              element={<Usuarios />}
            />

            <Route
              path="/usuarios/:id"
              element={<DetalleUsuario />}
            />

            <Route
              path="/prestamos"
              element={<Prestamos />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />
          </Routes>
        </main>

        <PiePagina />
      </div>
    </>
  );
}

// Configurar React Router según la ruta base del entorno.
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContenido />
    </BrowserRouter>
  );
}