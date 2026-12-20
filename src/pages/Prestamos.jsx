import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import EstadoCarga from '../components/EstadoCarga';
import EstadoError from '../components/EstadoError';
import EstadoVacio from '../components/EstadoVacio';
import TarjetaPrestamo from '../components/TarjetaPrestamo';

import {
  cargarPrestamos,
} from '../store/bibliotecaSlice';

import {
  establecerEstadoPrestamos,
} from '../store/filtrosSlice';

import { limpiarCache } from '../services/bibliotecaService';

// Presentar la sección de consulta de préstamos bibliotecarios.
export default function Prestamos() {
  const dispatch = useDispatch();

  const prestamos = useSelector(
    (state) => state.biblioteca.prestamos,
  );

  const estadoPrestamos = useSelector(
    (state) => state.filtros.estadoPrestamos,
  );

  const [intentoPrestamos, setIntentoPrestamos] = useState(0);

  // Consultar los préstamos aplicando el filtro seleccionado.
  useEffect(() => {
    const solicitud = dispatch(
      cargarPrestamos(estadoPrestamos),
    );

    return () => {
      solicitud.abort();
    };
  }, [dispatch, estadoPrestamos, intentoPrestamos]);

  // Recuperar la consulta de préstamos.
  function reintentarPrestamos() {
    limpiarCache();

    setIntentoPrestamos(
      (valor) => valor + 1,
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold sm:text-4xl">
        Préstamos bibliotecarios
      </h1>

      <p className="text-slate-600 dark:text-slate-300">
        Consulta los préstamos activos y devueltos
        de nuestra biblioteca.
      </p>

      <div
        className="mt-6 rounded-xl border
          border-slate-200 bg-white p-5
          dark:border-slate-700 dark:bg-slate-800"
      >
        <label
          htmlFor="filtro-estado-prestamo"
          className="mb-2 block text-sm font-semibold"
        >
          Estado del préstamo
        </label>

        <select
          id="filtro-estado-prestamo"
          name="estado"
          data-cy="filtro-estado-prestamo"
          value={estadoPrestamos}
          onChange={(event) => dispatch(
            establecerEstadoPrestamos(
              event.target.value,
            ),
          )}
          className="w-full rounded-lg
            border border-slate-300 bg-white
            px-4 py-3 text-sm text-slate-800
            focus-visible:outline-2
            focus-visible:outline-emerald-600
            dark:border-slate-600 dark:bg-slate-900
            dark:text-slate-100"
        >
          <option value="">
            Todos los préstamos
          </option>

          <option value="activo">
            Activos
          </option>

          <option value="devuelto">
            Devueltos
          </option>
        </select>
      </div>

      {prestamos.cargando ? (
        <EstadoCarga
          mensaje="Consultando préstamos bibliotecarios..."
        />
      ) : prestamos.error ? (
        <EstadoError
          mensaje={prestamos.error}
          onReintentar={reintentarPrestamos}
        />
      ) : (
        <>
          <p
            aria-live="polite"
            data-cy="cantidad-prestamos"
            className="mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300"
          >
            {prestamos.datos.length}{' '}
            {prestamos.datos.length === 1
              ? 'préstamo encontrado'
              : 'préstamos encontrados'}
          </p>

          {prestamos.datos.length === 0 ? (
            <EstadoVacio
              titulo="No se encontraron préstamos"
              mensaje="Selecciona otro estado para consultar los préstamos de la biblioteca."
            />
          ) : (
            <div
              data-cy="catalogo-prestamos"
              className="mt-5 grid grid-cols-1
                gap-5 lg:grid-cols-2"
            >
              {prestamos.datos.map((prestamo) => (
                <TarjetaPrestamo
                  key={prestamo.id}
                  prestamo={prestamo}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}