// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Identificar la clave utilizada para recuperar rutas directas.

const CLAVE_RUTA = 'lecturas-para-todos-ruta';

// Simular la ruta almacenada antes de inicializar la aplicación.

const recuperarRuta = ruta => {
  cy.visit('/', {
    onBeforeLoad(ventana) {
      ventana.sessionStorage.setItem(
        CLAVE_RUTA,
        ruta,
      );
    },
  });
};

// Verificar que la ruta temporal fue eliminada.

const verificarRutaEliminada = () => {
  cy.window().should(ventana => {
    expect(
      ventana.sessionStorage.getItem(CLAVE_RUTA),
    ).to.eq(null);
  });
};

// Verificar la ausencia de errores en la interfaz.

const verificarAusenciaDeErrores = () => {
  cy.get(selector('estado-error'))
    .should('not.exist');
};

// Verificar el detalle del libro seleccionado.

const verificarDetalleLibro = () => {
  cy.get(selector('detalle-libro'))
    .should('be.visible')
    .and('contain.text', 'El hobbit')
    .and('contain.text', 'J. R. R. Tolkien')
    .and('contain.text', '9780007458424');

  verificarAusenciaDeErrores();
};

// Verificar el detalle del usuario seleccionado.

const verificarDetalleUsuario = () => {
  cy.get(selector('detalle-usuario'))
    .should('be.visible')
    .and('contain.text', 'Camila González')
    .and('contain.text', 'El hobbit')
    .and('contain.text', 'Dune');

  verificarAusenciaDeErrores();
};

describe('Lecturas para Todos: navegación y recuperación de rutas', () => {
  it('NAV-01: Accede directamente al detalle de un libro', () => {
    cy.visit('/libros/1');

    cy.location('pathname')
      .should('eq', '/libros/1');

    verificarDetalleLibro();

    verificarRutaEliminada();

    // Comprobar que la navegación continúa disponible.

    cy.get(selector('nav-libros')).click();

    cy.location('pathname')
      .should('eq', '/libros');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);
  });

  it('NAV-02: Accede directamente al detalle de un usuario', () => {
    cy.visit('/usuarios/1');

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    verificarDetalleUsuario();

    verificarRutaEliminada();

    // Comprobar que la navegación continúa disponible.

    cy.get(selector('nav-usuarios')).click();

    cy.location('pathname')
      .should('eq', '/usuarios');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);
  });

  it('NAV-03: Recupera una ruta de libro almacenada', () => {
    recuperarRuta('/libros/1');

    cy.location('pathname')
      .should('eq', '/libros/1');

    verificarDetalleLibro();

    verificarRutaEliminada();

    // Recargar sin volver a utilizar la ruta temporal.

    cy.reload();

    cy.location('pathname')
      .should('eq', '/libros/1');

    verificarDetalleLibro();

    verificarRutaEliminada();

    // Verificar que no existe una redirección residual.

    cy.get(selector('nav-inicio')).click();

    cy.location('pathname')
      .should('eq', '/');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);
  });

  it('NAV-04: Recupera una ruta de usuario almacenada', () => {
    recuperarRuta('/usuarios/1');

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    verificarDetalleUsuario();

    verificarRutaEliminada();

    // Recargar la página recuperada.

    cy.reload();

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    verificarDetalleUsuario();

    verificarRutaEliminada();

    // Verificar la navegación posterior.

    cy.get(selector('nav-usuarios')).click();

    cy.location('pathname')
      .should('eq', '/usuarios');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);
  });

  it('NAV-05: Conserva los parámetros y fragmentos de una ruta', () => {
    recuperarRuta('/libros/1?origen=catalogo#contenido');

    cy.location('pathname')
      .should('eq', '/libros/1');

    cy.location('search')
      .should('eq', '?origen=catalogo');

    cy.location('hash')
      .should('eq', '#contenido');

    verificarDetalleLibro();

    verificarRutaEliminada();

    // Comprobar que la URL permanece después de recargar.

    cy.reload();

    cy.location('pathname')
      .should('eq', '/libros/1');

    cy.location('search')
      .should('eq', '?origen=catalogo');

    cy.location('hash')
      .should('eq', '#contenido');

    verificarDetalleLibro();

    verificarRutaEliminada();
  });

  it('NAV-06: Recupera una ruta inexistente y retorna al inicio', () => {
    recuperarRuta('/ruta-inexistente');

    cy.location('pathname')
      .should('eq', '/ruta-inexistente');

    cy.contains(
      'h1',
      '404 · Página no encontrada',
    ).should('be.visible');

    cy.get(selector('volver-inicio'))
      .should('be.visible');

    verificarRutaEliminada();

    // Regresar al inicio mediante React Router.

    cy.get(selector('volver-inicio')).click();

    cy.location('pathname')
      .should('eq', '/');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);

    verificarRutaEliminada();

    verificarAusenciaDeErrores();
  });
});