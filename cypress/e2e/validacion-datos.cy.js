// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Obtener los manejadores MSW disponibles en el entorno de pruebas.

const obtenerMocks = () =>
  cy.window()
    .its('lecturasParaTodosMocks')
    .should('exist');

// Simular una respuesta REST con datos específicos.

const simularRespuestaRest = (recurso, datos) => {
  obtenerMocks().then(({ worker, http, HttpResponse }) => {
    worker.use(
      http.get(
        `*/api/${recurso}`,
        () => HttpResponse.json(datos),
      ),
    );
  });
};

// Restablecer los manejadores originales de MSW.

const restablecerMocks = () => {
  obtenerMocks().then(({ worker }) => {
    worker.resetHandlers();
  });
};

// Verificar que una respuesta inválida genera un error recuperable.

const verificarRespuestaInvalida = recurso => {
  cy.get(selector('estado-error'))
    .should('be.visible')
    .and('have.attr', 'role', 'alert')
    .and('contain.text', 'Respuesta inválida');

  cy.get(selector(recurso))
    .should('not.exist');

  cy.get(selector('estado-error')).within(() => {
    cy.get(selector('reintentar'))
      .should('be.visible')
      .and('be.enabled');
  });
};

// Recuperar una consulta utilizando los manejadores originales.

const recuperarConsulta = () => {
  restablecerMocks();

  cy.get(selector('estado-error')).within(() => {
    cy.get(selector('reintentar')).click();
  });

  cy.get(selector('estado-error'))
    .should('not.exist');
};

describe('Lecturas para Todos: validación de datos REST', () => {
  beforeEach(() => {
    // Iniciar sin consultar recursos bibliotecarios.

    cy.visit('/ruta-inexistente');

    obtenerMocks();

    cy.get(selector('volver-inicio'))
      .should('be.visible');
  });

  afterEach(() => {
    // Restablecer los datos originales después de cada prueba.

    restablecerMocks();
  });

  it('VAL-01: Gestiona una consulta de préstamos sin registros', () => {
    simularRespuestaRest('prestamos', []);

    cy.get(selector('nav-prestamos')).click();

    cy.location('pathname')
      .should('eq', '/prestamos');

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '0 préstamos encontrados');

    cy.get(selector('estado-vacio'))
      .should('be.visible')
      .and('have.attr', 'role', 'status')
      .and('contain.text', 'No se encontraron préstamos')
      .and(
        'contain.text',
        'Selecciona otro estado para consultar los préstamos de la biblioteca.',
      );

    cy.get(selector('catalogo-prestamos'))
      .should('not.exist');

    cy.get(selector('tarjeta-prestamo'))
      .should('not.exist');

    cy.get(selector('estado-error'))
      .should('not.exist');

    // Recuperar los registros al seleccionar otro estado.

    restablecerMocks();

    cy.get(selector('filtro-estado-prestamo'))
      .select('activo');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 16);

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '16 préstamos encontrados');

    cy.get(selector('estado-vacio'))
      .should('not.exist');
  });

  it('VAL-02: Presenta correctamente una consulta con un único préstamo', () => {
    // Obtener un préstamo real desde la API simulada.

    cy.window().then(ventana =>
      ventana.fetch('/api/prestamos')
        .then(respuesta => respuesta.json()),
    ).then(prestamos => {
      expect(prestamos).to.have.length(20);

      simularRespuestaRest(
        'prestamos',
        [prestamos[0]],
      );
    });

    cy.get(selector('nav-prestamos')).click();

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 1);

    cy.get(selector('cantidad-prestamos'))
      .should('have.text', '1 préstamo encontrado');

    cy.get(selector('estado-vacio'))
      .should('not.exist');

    cy.get(selector('estado-error'))
      .should('not.exist');
  });

  it('VAL-03: Recupera el catálogo de préstamos ante un arreglo inválido', () => {
    simularRespuestaRest('prestamos', {
      mensaje: 'Estructura de respuesta incorrecta',
    });

    cy.get(selector('nav-prestamos')).click();

    verificarRespuestaInvalida('catalogo-prestamos');

    cy.get(selector('tarjeta-prestamo'))
      .should('not.exist');

    recuperarConsulta();

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 20);

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '20 préstamos encontrados');
  });

  it('VAL-04: Recupera los indicadores ante una respuesta nula', () => {
    simularRespuestaRest('resumen', null);

    cy.get(selector('nav-inicio')).click();

    verificarRespuestaInvalida('indicadores-biblioteca');

    recuperarConsulta();

    cy.get(selector('indicadores-biblioteca'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);
  });

  it('VAL-05: Recupera los indicadores ante una respuesta de texto', () => {
    simularRespuestaRest(
      'resumen',
      'Respuesta incorrecta',
    );

    cy.get(selector('nav-inicio')).click();

    verificarRespuestaInvalida('indicadores-biblioteca');

    recuperarConsulta();

    cy.get(selector('indicadores-biblioteca'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);
  });

  it('VAL-06: Recupera los indicadores ante una respuesta de tipo arreglo', () => {
    simularRespuestaRest('resumen', []);

    cy.get(selector('nav-inicio')).click();

    verificarRespuestaInvalida('indicadores-biblioteca');

    recuperarConsulta();

    cy.get(selector('indicadores-biblioteca'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);
  });
});