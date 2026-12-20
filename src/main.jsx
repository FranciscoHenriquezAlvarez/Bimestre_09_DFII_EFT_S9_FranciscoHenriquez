import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client/react';
import { http, HttpResponse, graphql } from 'msw';

import { crearStore } from './store/store';
import { crearCliente } from './graphql/client';
import { worker } from './mocks/browser';

import App from './App';
import './index.css';

// Inicializar los servicios y la aplicación React.
async function iniciar() {
  const base = import.meta.env.BASE_URL;
  const ruta = sessionStorage.getItem('lecturas-para-todos-ruta');

  // Recuperar la navegación directa desde GitHub Pages.
  if (ruta) {
    sessionStorage.removeItem('lecturas-para-todos-ruta');

    history.replaceState(
      null,
      '',
      base + ruta.slice(1),
    );
  }

  // Iniciar la simulación de las API REST y GraphQL.
  await worker.start({
    onUnhandledRequest: 'bypass',

    serviceWorker: {
      url: `${base}mockServiceWorker.js`,

      options: {
        scope: base,
      },
    },
  });

  // Habilitar los manejadores de MSW exclusivamente para Cypress.
  if (
    (import.meta.env.DEV || import.meta.env.MODE === 'coverage') &&
    window.Cypress
  ) {
    window.lecturasParaTodosMocks = {
      worker,
      http,
      HttpResponse,
      graphql,
    };
  }

  // Crear las instancias de Redux y Apollo Client.
  const store = crearStore();
  const cliente = crearCliente();

  // Integrar los proveedores con la aplicación React.
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={cliente}>
          <App />
        </ApolloProvider>
      </Provider>
    </StrictMode>,
  );
}

// Informar los errores durante la inicialización.
iniciar().catch((error) => {
  document.getElementById('root').textContent =
    `No fue posible iniciar Lecturas para Todos: ${error.message}`;
});