// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Obtener los manejadores MSW disponibles en el entorno de pruebas.

const obtenerMocks = () =>
  cy.window()
    .its('lecturasParaTodosMocks')
    .should('exist');

// Restablecer los manejadores originales de MSW.

const restablecerMocks = () => {
  obtenerMocks().then(({ worker }) => {
    worker.resetHandlers();
  });
};

// Crear una promesa cuya resolución pueda controlar la prueba.

const crearControl = () => {
  let resolver;

  const promesa = new Promise(resolve => {
    resolver = resolve;
  });

  return {
    promesa,
    resolver,
  };
};

// Obtener los datos originales desde la API REST simulada.

const obtenerDatos = ruta =>
  cy.window().then(ventana =>
    ventana.fetch(ruta).then(respuesta => {
      expect(respuesta.ok).to.eq(true);

      return respuesta.json();
    }),
  );

// Mantener pendiente una respuesta REST hasta recibir autorización.

const controlarRespuesta = (
  recurso,
  datos,
  estado = 200,
  genero = null,
) => {
  const control = crearControl();

  const solicitudes = {
    iniciadas: 0,
    finalizadas: 0,
  };

  obtenerMocks().then(({ worker, http, HttpResponse }) => {
    worker.use(
      http.get(
        `*/api/${recurso}`,
        async ({ request }) => {
          const direccion = new URL(request.url);

          // Permitir que otros géneros utilicen el manejador original.

          if (
            genero !== null &&
            direccion.searchParams.get('genero') !== genero
          ) {
            return;
          }

          solicitudes.iniciadas += 1;

          // Mantener la consulta pendiente hasta resolver la promesa.

          await control.promesa;

          solicitudes.finalizadas += 1;

          if (estado !== 200) {
            return new HttpResponse(null, {
              status: estado,
            });
          }

          return HttpResponse.json(datos);
        },
      ),
    );
  });

  return {
    solicitudes,
    liberar: control.resolver,
  };
};

// Verificar que la solicitud REST permanece pendiente.

const verificarSolicitudPendiente = control => {
  cy.wrap(control.solicitudes)
    .its('iniciadas')
    .should('eq', 1);

  cy.wrap(control.solicitudes)
    .its('finalizadas')
    .should('eq', 0);
};

// Permitir que el manejador entregue la respuesta REST.

const liberarRespuesta = control => {
  cy.then(() => {
    control.liberar();
  });

  cy.wrap(control.solicitudes)
    .its('finalizadas')
    .should('eq', 1);
};

// Verificar la ausencia de errores en la interfaz.

const verificarAusenciaDeErrores = () => {
  cy.get(selector('estado-error'))
    .should('not.exist');
};

// Verificar la visualización del catálogo de usuarios.

const verificarUsuarios = () => {
  cy.get(selector('catalogo-usuarios'))
    .should('be.visible');

  cy.get(selector('tarjeta-usuario'))
    .should('have.length', 10);

  cy.get(selector('cantidad-usuarios'))
    .should('contain.text', '10 usuarios encontrados');

  verificarAusenciaDeErrores();
};

describe('Lecturas para Todos: concurrencia de solicitudes REST', () => {
  beforeEach(() => {
    // Iniciar sin consultas bibliotecarias previas.

    cy.visit('/ruta-inexistente');

    obtenerMocks();

    cy.get(selector('volver-inicio'))
      .should('be.visible');
  });

  afterEach(() => {
    // Restablecer los manejadores originales después de cada prueba.

    restablecerMocks();
  });

  it('CON-01: Cancela una consulta al abandonar la página de usuarios', () => {
    obtenerDatos('/api/usuarios').then(usuarios => {
      expect(usuarios).to.have.length(10);

      const control = controlarRespuesta(
        'usuarios',
        usuarios,
      );

      cy.get(selector('nav-usuarios')).click();

      cy.location('pathname')
        .should('eq', '/usuarios');

      cy.get(selector('estado-carga'))
        .should('be.visible')
        .and(
          'contain.text',
          'Consultando usuarios de la biblioteca...',
        );

      verificarSolicitudPendiente(control);

      // Abandonar la página antes de recibir la respuesta.

      cy.get(selector('nav-libros')).click();

      cy.location('pathname')
        .should('eq', '/libros');

      cy.get(selector('tarjeta-libro'))
        .should('have.length', 25);

      verificarSolicitudPendiente(control);

      // Entregar la respuesta después de abandonar usuarios.

      liberarRespuesta(control);

      cy.get(selector('tarjeta-libro'))
        .should('have.length', 25);

      cy.get(selector('catalogo-usuarios'))
        .should('not.exist');

      verificarAusenciaDeErrores();

      // Comprobar que el módulo de usuarios sigue funcionando.

      cy.get(selector('nav-usuarios')).click();

      verificarUsuarios();
    });
  });

  it('CON-02: Comparte una solicitud pendiente al regresar a usuarios', () => {
    obtenerDatos('/api/usuarios').then(usuarios => {
      expect(usuarios).to.have.length(10);

      const control = controlarRespuesta(
        'usuarios',
        usuarios,
      );

      cy.get(selector('nav-usuarios')).click();

      cy.get(selector('estado-carga'))
        .should('be.visible');

      verificarSolicitudPendiente(control);

      // Abandonar temporalmente la consulta de usuarios.

      cy.get(selector('nav-libros')).click();

      cy.get(selector('tarjeta-libro'))
        .should('have.length', 25);

      // Regresar antes de finalizar la solicitud original.

      cy.get(selector('nav-usuarios')).click();

      cy.location('pathname')
        .should('eq', '/usuarios');

      cy.get(selector('estado-carga'))
        .should('be.visible');

      verificarSolicitudPendiente(control);

      liberarRespuesta(control);

      verificarUsuarios();

      // Comprobar que no se duplicó la solicitud HTTP.

      cy.wrap(control.solicitudes)
        .its('iniciadas')
        .should('eq', 1);

      cy.get(selector('estado-carga'))
        .should('not.exist');
    });
  });

  it('CON-03: Conserva el último género ante respuestas fuera de orden', () => {
    obtenerDatos('/api/libros?genero=Fantas%C3%ADa')
      .then(libros => {
        expect(libros).to.have.length(5);

        const control = controlarRespuesta(
          'libros',
          libros,
          200,
          'Fantasía',
        );

        cy.get(selector('nav-libros')).click();

        cy.get(selector('tarjeta-libro'))
          .should('have.length', 25);

        cy.get(selector('filtro-genero'))
          .should('be.enabled')
          .select('Fantasía');

        cy.get(selector('estado-carga'))
          .should('be.visible')
          .and(
            'contain.text',
            'Consultando catálogo de libros...',
          );

        verificarSolicitudPendiente(control);

        // Seleccionar otro género antes de recibir Fantasía.

        cy.get(selector('filtro-genero'))
          .select('Ciencia ficción');

        cy.get(selector('tarjeta-libro'))
          .should('have.length', 5);

        cy.contains(
          selector('titulo-libro'),
          'Dune',
        ).should('be.visible');

        cy.contains(
          selector('titulo-libro'),
          'El hobbit',
        ).should('not.exist');

        verificarSolicitudPendiente(control);

        // Entregar posteriormente la respuesta del género anterior.

        liberarRespuesta(control);

        cy.get(selector('filtro-genero'))
          .should('have.value', 'Ciencia ficción');

        cy.get(selector('tarjeta-libro'))
          .should('have.length', 5);

        cy.contains(
          selector('titulo-libro'),
          'Dune',
        ).should('be.visible');

        cy.contains(
          selector('titulo-libro'),
          'El hobbit',
        ).should('not.exist');

        verificarAusenciaDeErrores();

        // Verificar que el género anterior continúa disponible.

        cy.get(selector('filtro-genero'))
          .select('Fantasía');

        cy.get(selector('tarjeta-libro'))
          .should('have.length', 5);

        cy.contains(
          selector('titulo-libro'),
          'El hobbit',
        ).should('be.visible');

        verificarAusenciaDeErrores();
      });
  });

  it('CON-04: Evita mostrar errores de una consulta cancelada', () => {
    const control = controlarRespuesta(
      'usuarios',
      null,
      503,
    );

    cy.get(selector('nav-usuarios')).click();

    cy.get(selector('estado-carga'))
      .should('be.visible');

    verificarSolicitudPendiente(control);

    // Abandonar la página antes de recibir el error HTTP.

    cy.get(selector('nav-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    verificarSolicitudPendiente(control);

    liberarRespuesta(control);

    cy.location('pathname')
      .should('eq', '/libros');

    verificarAusenciaDeErrores();

    // Recuperar el servicio original y consultar nuevamente.

    restablecerMocks();

    cy.get(selector('nav-usuarios')).click();

    verificarUsuarios();

    cy.get(selector('estado-carga'))
      .should('not.exist');
  });
});