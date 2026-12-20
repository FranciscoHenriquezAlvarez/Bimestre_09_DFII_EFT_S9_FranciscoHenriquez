import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { CLAVE_TEMA } from '../store/temaSlice';

// Sincronizar el tema global con el documento y el almacenamiento local.
export default function SincronizadorTema() {
  const modo = useSelector(
    (state) => state.tema.modo,
  );

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      modo === 'oscuro',
    );

    localStorage.setItem(
      CLAVE_TEMA,
      modo,
    );
  }, [modo]);

  return null;
}