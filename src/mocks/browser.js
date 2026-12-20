import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

// Configurar la simulación de las API en el navegador.
export const worker = setupWorker(...handlers);