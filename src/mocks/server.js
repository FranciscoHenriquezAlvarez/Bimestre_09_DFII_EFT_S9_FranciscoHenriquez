import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

// Configurar la simulación de las API en las pruebas.
export const server = setupServer(...handlers);