// Obtener elementos mediante selectores exclusivos para pruebas.

const selector = nombre => `[data-cy="${nombre}"]`;

// Ejecutar una solicitud REST desde el navegador.

const consultarRest = ruta =>
  cy.window().then(async ventana => {
    const respuesta = await ventana.fetch(ruta);
    const datos = await respuesta.json();

    return {
      estado: respuesta.status,
      correcta: respuesta.ok,
      datos,
    };
  });

// Verificar una respuesta REST satisfactoria.

const verificarRespuestaCorrecta = respuesta => {
  expect(respuesta.estado).to.eq(200);
  expect(respuesta.correcta).to.eq(true);
};

// Verificar una respuesta REST de recurso inexistente.

const verificarRecursoInexistente = (
  respuesta,
  mensaje,
) => {
  expect(respuesta.estado).to.eq(404);
  expect(respuesta.correcta).to.eq(false);

  expect(respuesta.datos).to.deep.eq({
    mensaje,
  });
};

describe('Lecturas para Todos: integración de la API REST', () => {
  beforeEach(() => {
    // Inicializar MSW sin consultar recursos bibliotecarios.

    cy.visit('/ruta-inexistente');

    cy.window()
      .its('lecturasParaTodosMocks')
      .should('exist');

    cy.get(selector('volver-inicio'))
      .should('be.visible');
  });

  it('API-01: Consulta un libro existente mediante REST', () => {
    consultarRest('/api/libros/1').then(respuesta => {
      verificarRespuestaCorrecta(respuesta);

      const libro = respuesta.datos;

      expect(libro.id).to.eq(1);
      expect(libro.titulo).to.eq('El hobbit');
      expect(libro.autor).to.eq('J. R. R. Tolkien');
      expect(libro.isbn).to.eq('9780007458424');
      expect(libro.genero).to.eq('Fantasía');

      expect(libro.ejemplaresTotales).to.eq(4);
      expect(libro.ejemplaresPrestados).to.eq(2);
      expect(libro.ejemplaresDisponibles).to.eq(2);

      expect(libro.usuariosPrestatarios)
        .to.have.length(2);

      libro.usuariosPrestatarios.forEach(usuario => {
        expect(usuario).to.have.property('id');
        expect(usuario).to.have.property('nombre');

        expect(usuario.fechaPrestamo)
          .to.match(/^\d{4}-\d{2}-\d{2}$/);

        expect(usuario.fechaDevolucion)
          .to.match(/^\d{4}-\d{2}-\d{2}$/);
      });
    });
  });

  it('API-02: Devuelve HTTP 404 para un libro inexistente', () => {
    consultarRest('/api/libros/999').then(respuesta => {
      verificarRecursoInexistente(
        respuesta,
        'Libro no encontrado.',
      );
    });
  });

  it('API-03: Gestiona un identificador de libro inválido', () => {
    consultarRest('/api/libros/abc').then(respuesta => {
      verificarRecursoInexistente(
        respuesta,
        'Libro no encontrado.',
      );
    });
  });

  it('API-04: Consulta un usuario existente mediante REST', () => {
    consultarRest('/api/usuarios/1').then(respuesta => {
      verificarRespuestaCorrecta(respuesta);

      const usuario = respuesta.datos;

      expect(usuario.id).to.eq(1);
      expect(usuario.nombre).to.eq('Camila González');

      expect(usuario.cantidadPrestamosActivos)
        .to.eq(2);

      expect(usuario.prestamosActivos)
        .to.have.length(2);

      const titulos = usuario.prestamosActivos.map(
        prestamo => prestamo.libro.titulo,
      );

      expect(titulos).to.have.members([
        'El hobbit',
        'Dune',
      ]);

      usuario.prestamosActivos.forEach(prestamo => {
        expect(prestamo.estado).to.eq('activo');
        expect(prestamo.usuarioId).to.eq(usuario.id);

        expect(prestamo.libro)
          .to.have.property('autor');

        expect(prestamo.libro)
          .to.have.property('isbn');

        expect(prestamo.fechaPrestamo)
          .to.match(/^\d{4}-\d{2}-\d{2}$/);

        expect(prestamo.fechaDevolucion)
          .to.match(/^\d{4}-\d{2}-\d{2}$/);
      });
    });
  });

  it('API-05: Devuelve HTTP 404 para un usuario inexistente', () => {
    consultarRest('/api/usuarios/999').then(respuesta => {
      verificarRecursoInexistente(
        respuesta,
        'Usuario no encontrado.',
      );
    });
  });

  it('API-06: Gestiona un identificador de usuario inválido', () => {
    consultarRest('/api/usuarios/abc').then(respuesta => {
      verificarRecursoInexistente(
        respuesta,
        'Usuario no encontrado.',
      );
    });
  });

  it('API-07: Mantiene la consistencia del catálogo de libros', () => {
    consultarRest('/api/libros').then(respuesta => {
      verificarRespuestaCorrecta(respuesta);

      const libros = respuesta.datos;

      expect(libros).to.have.length(25);

      cy.wrap(libros).each(libro => {
        return consultarRest(
          `/api/libros/${libro.id}`,
        ).then(detalle => {
          verificarRespuestaCorrecta(detalle);

          expect(detalle.datos).to.deep.eq(libro);

          expect(libro.ejemplaresDisponibles).to.eq(
            libro.ejemplaresTotales -
              libro.ejemplaresPrestados,
          );

          expect(libro.usuariosPrestatarios)
            .to.have.length(libro.ejemplaresPrestados);
        });
      });
    });
  });

  it('API-08: Mantiene la consistencia del catálogo de usuarios', () => {
    consultarRest('/api/usuarios').then(respuesta => {
      verificarRespuestaCorrecta(respuesta);

      const usuarios = respuesta.datos;

      expect(usuarios).to.have.length(10);

      cy.wrap(usuarios).each(usuario => {
        return consultarRest(
          `/api/usuarios/${usuario.id}`,
        ).then(detalle => {
          verificarRespuestaCorrecta(detalle);

          expect(detalle.datos).to.deep.eq(usuario);

          expect(usuario.prestamosActivos)
            .to.have.length(
              usuario.cantidadPrestamosActivos,
            );

          usuario.prestamosActivos.forEach(prestamo => {
            expect(prestamo.estado).to.eq('activo');

            expect(prestamo.usuarioId)
              .to.eq(usuario.id);
          });
        });
      });
    });
  });
});