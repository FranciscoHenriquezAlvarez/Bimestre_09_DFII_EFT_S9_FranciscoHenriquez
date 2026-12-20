// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Obtener los manejadores MSW disponibles en el entorno de pruebas.

const obtenerMocks = () =>
  cy.window()
    .its('lecturasParaTodosMocks')
    .should('exist');

// Simular un error HTTP 503 en un recurso REST.

const simularErrorRest = recurso => {
  obtenerMocks().then(({ worker, http, HttpResponse }) => {
    worker.use(
      http.get(
        `*/api/${recurso}`,
        () => new HttpResponse(null, {
          status: 503,
        }),
      ),
    );
  });
};

// Simular un error en una consulta GraphQL.

const simularErrorGraphQL = consulta => {
  obtenerMocks().then(({ worker, graphql, HttpResponse }) => {
    worker.use(
      graphql.query(
        consulta,
        () => HttpResponse.json({
          errors: [
            {
              message: 'Error simulado de GraphQL',
            },
          ],
        }),
      ),
    );
  });
};

// Simular errores GraphQL y contabilizar las consultas realizadas.

const simularErrorGraphQLConContador = consulta => {
  const solicitudes = {
    cantidad: 0,
  };

  obtenerMocks().then(({ worker, graphql, HttpResponse }) => {
    worker.use(
      graphql.query(
        consulta,
        () => {
          solicitudes.cantidad += 1;

          return HttpResponse.json({
            errors: [
              {
                message: 'Error simulado de GraphQL',
              },
            ],
          });
        },
      ),
    );
  });

  return solicitudes;
};

// Verificar la cantidad de consultas GraphQL realizadas.

const verificarSolicitudes = (solicitudes, cantidad) => {
  cy.wrap(solicitudes)
    .its('cantidad')
    .should('eq', cantidad);
};

// Restablecer los manejadores originales de MSW.

const restablecerMocks = () => {
  obtenerMocks().then(({ worker }) => {
    worker.resetHandlers();
  });
};

// Verificar el estado de error y la ausencia del recurso afectado.

const verificarError = (mensaje, recurso) => {
  cy.get(selector('estado-error'))
    .should('be.visible')
    .and('contain.text', mensaje);

  cy.get(selector('estado-error'))
    .should('have.attr', 'role', 'alert');

  cy.get(selector(recurso))
    .should('not.exist');

  cy.get(selector('estado-error')).within(() => {
    cy.get(selector('reintentar'))
      .should('be.visible')
      .and('be.enabled');
  });
};

// Reintentar una consulta sin restablecer el servicio.

const reintentarConsulta = () => {
  cy.get(selector('estado-error')).within(() => {
    cy.get(selector('reintentar')).click();
  });
};

// Restablecer el servicio y solicitar nuevamente los datos.

const recuperarConsulta = () => {
  restablecerMocks();

  cy.get(selector('estado-error')).within(() => {
    cy.get(selector('reintentar')).click();
  });

  cy.get(selector('estado-error'))
    .should('not.exist');
};

describe('Lecturas para Todos: recuperación de errores', () => {
  beforeEach(() => {
    // Iniciar en una ruta que no consulte recursos bibliotecarios.

    cy.visit('/ruta-inexistente');

    obtenerMocks();

    cy.get(selector('volver-inicio'))
      .should('be.visible');
  });

  afterEach(() => {
    // Evitar que los errores simulados afecten otras pruebas.

    restablecerMocks();
  });

  it('REC-01: Recupera los indicadores bibliotecarios ante un error REST', () => {
    simularErrorRest('resumen');

    cy.get(selector('nav-inicio')).click();

    cy.location('pathname')
      .should('eq', '/');

    verificarError(
      'Error HTTP 503',
      'indicadores-biblioteca',
    );

    recuperarConsulta();

    cy.get(selector('indicadores-biblioteca'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);

    cy.contains(
      `${selector('tarjeta-indicador')} h3`,
      'Títulos en catálogo',
    )
      .closest(selector('tarjeta-indicador'))
      .find(selector('valor-indicador'))
      .should('have.text', '25');

    cy.contains(
      `${selector('tarjeta-indicador')} h3`,
      'Ejemplares prestados',
    )
      .closest(selector('tarjeta-indicador'))
      .find(selector('valor-indicador'))
      .should('have.text', '16');
  });

  it('REC-02: Recupera los géneros literarios ante un error REST', () => {
    simularErrorRest('generos');

    cy.get(selector('nav-libros')).click();

    cy.location('pathname')
      .should('eq', '/libros');

    cy.get(selector('estado-error'))
      .should('be.visible')
      .and(
        'contain.text',
        'No fue posible consultar los géneros: Error HTTP 503',
      );

    cy.get(selector('estado-error'))
      .should('have.attr', 'role', 'alert');

    cy.get(selector('filtro-genero'))
      .should('be.disabled');

    cy.get(`${selector('filtro-genero')} option`)
      .should('have.length', 1);

    // Comprobar que el catálogo permanece disponible.

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    recuperarConsulta();

    cy.get(selector('filtro-genero'))
      .should('be.enabled');

    cy.get(`${selector('filtro-genero')} option`)
      .should('have.length', 6);

    cy.get(selector('filtro-genero'))
      .select('Fantasía');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 5);

    cy.get(selector('cantidad-libros'))
      .should('contain.text', '5 libros encontrados');
  });

  it('REC-03: Recupera el catálogo de libros ante un error REST', () => {
    simularErrorRest('libros');

    cy.get(selector('nav-libros')).click();

    cy.location('pathname')
      .should('eq', '/libros');

    verificarError(
      'Error HTTP 503',
      'catalogo-libros',
    );

    cy.get(selector('tarjeta-libro'))
      .should('not.exist');

    // Comprobar que los géneros no resultan afectados.

    cy.get(`${selector('filtro-genero')} option`)
      .should('have.length', 6);

    cy.get(selector('filtro-genero'))
      .should('be.enabled');

    recuperarConsulta();

    cy.get(selector('catalogo-libros'))
      .should('be.visible');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.get(selector('cantidad-libros'))
      .should('contain.text', '25 libros encontrados');

    cy.get(selector('buscar-libro'))
      .type('El hobbit');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('titulo-libro'))
      .should('have.text', 'El hobbit');
  });

  it('REC-04: Recupera el catálogo de usuarios ante un error REST', () => {
    simularErrorRest('usuarios');

    cy.get(selector('nav-usuarios')).click();

    cy.location('pathname')
      .should('eq', '/usuarios');

    verificarError(
      'Error HTTP 503',
      'catalogo-usuarios',
    );

    cy.get(selector('tarjeta-usuario'))
      .should('not.exist');

    recuperarConsulta();

    cy.get(selector('catalogo-usuarios'))
      .should('be.visible');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);

    cy.get(selector('cantidad-usuarios'))
      .should('contain.text', '10 usuarios encontrados');

    cy.get(selector('prestamo-usuario'))
      .should('have.length', 16);

    cy.get(selector('buscar-usuario'))
      .type('Camila');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 1);

    cy.get(selector('nombre-usuario'))
      .should('have.text', 'Camila González');
  });

  it('REC-05: Recupera el catálogo de préstamos ante un error REST', () => {
    simularErrorRest('prestamos');

    cy.get(selector('nav-prestamos')).click();

    cy.location('pathname')
      .should('eq', '/prestamos');

    verificarError(
      'Error HTTP 503',
      'catalogo-prestamos',
    );

    cy.get(selector('tarjeta-prestamo'))
      .should('not.exist');

    recuperarConsulta();

    cy.get(selector('catalogo-prestamos'))
      .should('be.visible');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 20);

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '20 préstamos encontrados');

    cy.get(selector('filtro-estado-prestamo'))
      .select('activo');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 16);

    cy.get(selector('filtro-estado-prestamo'))
      .select('devuelto');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 4);
  });

  it('REC-06: Recupera el detalle de un libro ante un error GraphQL', () => {
    simularErrorGraphQL('DetalleLibro');

    cy.get(selector('nav-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.contains(
      selector('titulo-libro'),
      'El hobbit',
    )
      .closest(selector('tarjeta-libro'))
      .find(selector('ver-detalle-libro'))
      .click();

    cy.location('pathname')
      .should('eq', '/libros/1');

    verificarError(
      'No fue posible cargar el detalle del libro.',
      'detalle-libro',
    );

    recuperarConsulta();

    cy.get(selector('detalle-libro'))
      .should('be.visible');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'El hobbit');

    cy.get(selector('autor-detalle-libro'))
      .should('have.text', 'J. R. R. Tolkien');

    cy.get(selector('isbn-detalle-libro'))
      .should('have.text', '9780007458424');

    cy.get(selector('disponibilidad-detalle-libro'))
      .should('have.text', 'Disponible');

    cy.get(selector('prestatario-detalle-libro'))
      .should('have.length', 2);

    cy.contains(
      selector('ver-usuario-prestatario'),
      'Camila González',
    ).should('be.visible');

    cy.contains(
      selector('ver-usuario-prestatario'),
      'Matías Rodríguez',
    ).should('be.visible');

    cy.get(selector('volver-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);
  });

  it('REC-07: Recupera el detalle de un usuario ante un error GraphQL', () => {
    simularErrorGraphQL('DetalleUsuario');

    cy.get(selector('nav-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);

    cy.contains(
      selector('nombre-usuario'),
      'Camila González',
    )
      .closest(selector('tarjeta-usuario'))
      .find(selector('ver-detalle-usuario'))
      .click();

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    verificarError(
      'No fue posible cargar el detalle del usuario.',
      'detalle-usuario',
    );

    recuperarConsulta();

    cy.get(selector('detalle-usuario'))
      .should('be.visible');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Camila González');

    cy.get(selector('estado-detalle-usuario'))
      .should('have.text', 'Con préstamos activos');

    cy.get(selector('prestamo-detalle-usuario'))
      .should('have.length', 2);

    cy.contains(
      selector('titulo-libro-prestado'),
      'El hobbit',
    ).should('be.visible');

    cy.contains(
      selector('titulo-libro-prestado'),
      'Dune',
    ).should('be.visible');

    cy.get(selector('volver-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);
  });

  it('REC-08: Recupera el detalle de un libro después de un reintento fallido', () => {
    const solicitudes =
      simularErrorGraphQLConContador('DetalleLibro');

    cy.get(selector('nav-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.contains(
      selector('titulo-libro'),
      'El hobbit',
    )
      .closest(selector('tarjeta-libro'))
      .find(selector('ver-detalle-libro'))
      .click();

    cy.location('pathname')
      .should('eq', '/libros/1');

    // Verificar el error de la consulta inicial.

    verificarError(
      'No fue posible cargar el detalle del libro.',
      'detalle-libro',
    );

    verificarSolicitudes(solicitudes, 1);

    // Reintentar mientras el servicio continúa presentando errores.

    reintentarConsulta();

    verificarSolicitudes(solicitudes, 2);

    verificarError(
      'No fue posible cargar el detalle del libro.',
      'detalle-libro',
    );

    cy.location('pathname')
      .should('eq', '/libros/1');

    // Restablecer el servicio y realizar un segundo reintento.

    recuperarConsulta();

    cy.get(selector('detalle-libro'))
      .should('be.visible');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'El hobbit');

    cy.get(selector('autor-detalle-libro'))
      .should('have.text', 'J. R. R. Tolkien');

    cy.get(selector('isbn-detalle-libro'))
      .should('have.text', '9780007458424');

    cy.get(selector('disponibilidad-detalle-libro'))
      .should('have.text', 'Disponible');

    cy.get(selector('prestatario-detalle-libro'))
      .should('have.length', 2);

    cy.get(selector('estado-error'))
      .should('not.exist');
  });

  it('REC-09: Recupera el detalle de un usuario después de un reintento fallido', () => {
    const solicitudes =
      simularErrorGraphQLConContador('DetalleUsuario');

    cy.get(selector('nav-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);

    cy.contains(
      selector('nombre-usuario'),
      'Camila González',
    )
      .closest(selector('tarjeta-usuario'))
      .find(selector('ver-detalle-usuario'))
      .click();

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    // Verificar el error de la consulta inicial.

    verificarError(
      'No fue posible cargar el detalle del usuario.',
      'detalle-usuario',
    );

    verificarSolicitudes(solicitudes, 1);

    // Reintentar mientras el servicio continúa presentando errores.

    reintentarConsulta();

    verificarSolicitudes(solicitudes, 2);

    verificarError(
      'No fue posible cargar el detalle del usuario.',
      'detalle-usuario',
    );

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    // Restablecer el servicio y realizar un segundo reintento.

    recuperarConsulta();

    cy.get(selector('detalle-usuario'))
      .should('be.visible');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Camila González');

    cy.get(selector('estado-detalle-usuario'))
      .should('have.text', 'Con préstamos activos');

    cy.get(selector('prestamo-detalle-usuario'))
      .should('have.length', 2);

    cy.contains(
      selector('titulo-libro-prestado'),
      'El hobbit',
    ).should('be.visible');

    cy.contains(
      selector('titulo-libro-prestado'),
      'Dune',
    ).should('be.visible');

    cy.get(selector('estado-error'))
      .should('not.exist');
  });
});