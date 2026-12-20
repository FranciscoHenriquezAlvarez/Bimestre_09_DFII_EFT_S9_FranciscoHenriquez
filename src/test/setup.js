import '@testing-library/jest-dom';
import { server } from '../mocks/server';
import { limpiarCache } from '../services/bibliotecaService';

// Iniciar la interceptación de solicitudes antes de las pruebas.
beforeAll(() => {
  server.listen({
    onUnhandledRequest: 'error',
  });
});

// Restablecer el entorno después de cada prueba.
afterEach(() => {
  server.resetHandlers();
  limpiarCache();
  localStorage.clear();
});

// Finalizar la interceptación al completar las pruebas.
afterAll(() => {
  server.close();
});