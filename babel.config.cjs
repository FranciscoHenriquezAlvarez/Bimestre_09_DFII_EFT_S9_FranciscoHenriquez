// Configuración de Babel para ejecutar pruebas con Jest.
module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: 'current',
        },
      },
    ],
    [
      '@babel/preset-react',
      {
        runtime: 'automatic',
      },
    ],
  ],

  // Compatibilidad con las variables de entorno de Vite.
  plugins: [
    'babel-plugin-transform-vite-meta-env',
  ],
};