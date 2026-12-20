// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Definir el mensaje utilizado para simular un fallo de inicialización.

const MENSAJE_ERROR = 'Error simulado de registro del Service Worker';

// Simular un fallo durante el registro del Service Worker.

const simularErrorInicializacion = () => {
  cy.visit('/', {
    onBeforeLoad(ventana) {
      cy.stub(
        ventana.navigator.serviceWorker,
        'getRegistrations',
      ).resolves([]);

      cy.stub(
        ventana.navigator.serviceWorker,
        'register',
      ).rejects(
        new ventana.Error(MENSAJE_ERROR),
      ).as('registroServiceWorker');
    },
  });
};

// Verificar que la aplicación informa el fallo de inicialización.

const verificarErrorInicializacion = () => {
  cy.get('@registroServiceWorker')
    .should('have.been.called');

  cy.get('#root')
    .should('be.visible')
    .and(
      'contain.text',
      'No fue posible iniciar Lecturas para Todos:',
    )
    .and('contain.text', MENSAJE_ERROR);

  cy.get(selector('tarjeta-indicador'))
    .should('not.exist');

  cy.get(selector('nav-inicio'))
    .should('not.exist');
};

describe('Lecturas para Todos: inicialización de la aplicación', () => {
  it('INI-01: Informa un fallo durante la inicialización de MSW', () => {
    simularErrorInicializacion();

    verificarErrorInicializacion();
  });

  it('INI-02: Recupera la aplicación después de un fallo de inicialización', () => {
    simularErrorInicializacion();

    verificarErrorInicializacion();

    // Restaurar el comportamiento original del navegador.

    cy.get('@registroServiceWorker').then(registro => {
      registro.restore();
    });

    // Inicializar nuevamente la aplicación.

    cy.reload();

    cy.get('#root')
      .should(
        'not.contain.text',
        'No fue posible iniciar Lecturas para Todos:',
      );

    cy.get(selector('nav-inicio'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);

    cy.get(selector('estado-error'))
      .should('not.exist');

    // Verificar que las consultas REST funcionan nuevamente.

    cy.get(selector('nav-libros')).click();

    cy.location('pathname')
      .should('eq', '/libros');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.get(selector('estado-error'))
      .should('not.exist');
  });
});