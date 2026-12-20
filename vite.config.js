import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createInstrumenter } from 'istanbul-lib-instrument';

// Instrumentar directamente el código fuente original.
function instrumentarCoberturaE2E() {
  return {
    name: 'lecturas-para-todos-cobertura-e2e',
    enforce: 'pre',

    transform(codigo, id) {
      // Normalizar la ruta del archivo.
      const archivo = id.split('?')[0].replace(/\\/g, '/');

      // Instrumentar exclusivamente archivos fuente de la aplicación.
      if (
        !archivo.includes('/src/') ||
        archivo.includes('/node_modules/') ||
        archivo.includes('/src/test/') ||
        !/\.(js|jsx)$/.test(archivo) ||
        /\.test\.(js|jsx)$/.test(archivo)
      ) {
        return null;
      }

      // Configurar Istanbul para procesar JavaScript y JSX.
      const instrumentador = createInstrumenter({
        coverageGlobalScopeFunc: false,
        coverageGlobalScope: 'globalThis',
        preserveComments: true,
        produceSourceMap: true,
        esModules: true,
        compact: false,
        parserPlugins: ['jsx'],
      });

      // Registrar las posiciones del código fuente original.
      const codigoInstrumentado = instrumentador.instrumentSync(
        codigo,
        archivo
      );

      // Entregar a Vite el código instrumentado y su mapa.
      return {
        code: codigoInstrumentado,
        map: instrumentador.lastSourceMap(),
      };
    },
  };
}

export default defineConfig(({ command, mode }) => {
  // Activar la instrumentación únicamente en la compilación E2E.
  const coberturaE2E = command === 'build' && mode === 'coverage';

  return {
    plugins: [
      // Instrumentar antes de transformar el código JSX.
      ...(coberturaE2E ? [instrumentarCoberturaE2E()] : []),

      react(),
      tailwindcss(),
    ],

    // Configurar la ruta base para desarrollo, cobertura y GitHub Pages.
    base: command === 'build' && !coberturaE2E
      ? '/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/'
      : '/',

    build: {
      // Separar la compilación E2E de la compilación de producción.
      outDir: coberturaE2E ? 'dist-coverage' : 'dist',

      // Generar mapas de código fuente para las pruebas de cobertura.
      sourcemap: coberturaE2E,

      // Conservar el código sin minificar durante las pruebas de cobertura.
      minify: coberturaE2E ? false : undefined,

      // Separar las principales dependencias en bloques independientes.
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /node_modules\/(react|react-dom|scheduler)\//,
              },
              {
                name: 'vendor-router',
                test: /node_modules\/(react-router|react-router-dom)\//,
              },
              {
                name: 'vendor-redux',
                test: /node_modules\/(@reduxjs\/toolkit|react-redux|redux|redux-thunk|immer|reselect)\//,
              },
              {
                name: 'vendor-apollo',
                test: /node_modules\/@apollo\/client\//,
              },
              {
                name: 'vendor-graphql',
                test: /node_modules\/graphql\//,
              },
              {
                name: 'vendor-rxjs',
                test: /node_modules\/rxjs\//,
              },
              {
                name: 'vendor-msw',
                test: /node_modules\/msw\//,
              },
            ],
          },
        },
      },
    },
  };
});