// Completar la cobertura E2E de los archivos fuente no ejecutados.

const fs = require('node:fs');
const path = require('node:path');
const { createInstrumenter } = require('istanbul-lib-instrument');

// Definir las rutas de trabajo.
const raizProyecto = path.resolve(__dirname, '..');
const carpetaFuente = path.join(raizProyecto, 'src');
const archivoCobertura = path.join(
  raizProyecto,
  '.nyc_output',
  'out.json',
);

// Obtener los archivos fuente incluidos en la medición.
function obtenerArchivos(directorio) {
  return fs.readdirSync(directorio, {
    withFileTypes: true,
  }).flatMap((entrada) => {
    const ruta = path.join(directorio, entrada.name);

    if (entrada.isDirectory()) {
      return entrada.name === 'test'
        ? []
        : obtenerArchivos(ruta);
    }

    const esCodigoFuente = /\.(js|jsx)$/.test(entrada.name);
    const esPrueba = /\.test\.(js|jsx)$/.test(entrada.name);

    return esCodigoFuente && !esPrueba ? [ruta] : [];
  });
}

// Generar contadores iniciales para un archivo no ejecutado.
function generarCoberturaInicial(archivo) {
  const instrumentador = createInstrumenter({
    esModules: true,
    compact: false,
    parserPlugins: ['jsx'],
  });

  instrumentador.instrumentSync(
    fs.readFileSync(archivo, 'utf8'),
    archivo,
  );

  return instrumentador.lastFileCoverage();
}

// Completar exclusivamente los archivos sin información de cobertura.
function completarCobertura() {
  if (!fs.existsSync(archivoCobertura)) {
    throw new Error(
      'No existe información de cobertura recopilada por Cypress.',
    );
  }

  const cobertura = JSON.parse(
    fs.readFileSync(archivoCobertura, 'utf8'),
  );

  const archivos = obtenerArchivos(carpetaFuente);

  let archivosIncorporados = 0;

  archivos.forEach((archivo) => {
    const claveExistente = Object.keys(cobertura).find(
      (clave) => path.resolve(
        cobertura[clave].path || clave,
      ) === archivo,
    );

    const registro = claveExistente
      ? cobertura[claveExistente]
      : null;

    const tieneContadores = registro && (
      Object.keys(registro.s || {}).length > 0 ||
      Object.keys(registro.f || {}).length > 0 ||
      Object.keys(registro.b || {}).length > 0
    );

    if (tieneContadores) {
      return;
    }

    if (claveExistente) {
      delete cobertura[claveExistente];
    }

    cobertura[archivo] = generarCoberturaInicial(archivo);

    archivosIncorporados += 1;
  });

  fs.writeFileSync(
    archivoCobertura,
    JSON.stringify(cobertura, null, 2),
    'utf8',
  );

  return archivosIncorporados;
}

// Ejecutar la consolidación desde la línea de comandos.
if (require.main === module) {
  const cantidad = completarCobertura();

  process.stdout.write(
    `Archivos incorporados a la cobertura E2E: ${cantidad}\n`,
  );
}

module.exports = {
  completarCobertura,
};