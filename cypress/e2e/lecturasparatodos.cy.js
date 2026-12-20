// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Abrir el catálogo de libros desde la página principal.

const abrirCatalogo = () => {
  cy.visit('/');

  cy.get(selector('explorar-libros')).click();

  cy.get(selector('tarjeta-libro'))
    .should('have.length', 25);
};

// Abrir el catálogo de usuarios desde la página principal.

const abrirUsuarios = () => {
  cy.visit('/');

  cy.get(selector('consultar-usuarios')).click();

  cy.get(selector('tarjeta-usuario'))
    .should('have.length', 10);
};

// Abrir la sección de préstamos bibliotecarios.

const abrirPrestamos = () => {
  cy.visit('/');

  cy.get(selector('nav-prestamos')).click();

  cy.get(selector('tarjeta-prestamo'))
    .should('have.length', 20);
};

// Obtener una tarjeta de libro mediante su título.

const obtenerLibro = titulo =>
  cy.contains(selector('titulo-libro'), titulo)
    .closest(selector('tarjeta-libro'));

// Obtener una tarjeta de usuario mediante su nombre.

const obtenerUsuario = nombre =>
  cy.contains(selector('nombre-usuario'), nombre)
    .closest(selector('tarjeta-usuario'));

// Verificar el valor de un indicador bibliotecario.

const verificarIndicador = (titulo, valor) => {
  cy.contains(
    `${selector('tarjeta-indicador')} h3`,
    titulo,
  )
    .closest(selector('tarjeta-indicador'))
    .find(selector('valor-indicador'))
    .should('have.text', String(valor));
};

// Verificar la distribución de columnas de una cuadrícula.

const verificarColumnas = (nombre, cantidad) => {
  cy.get(selector(nombre)).should(($elemento) => {
    const estilos = $elemento[0]
      .ownerDocument.defaultView
      .getComputedStyle($elemento[0]);

    const columnas = estilos.gridTemplateColumns
      .trim()
      .split(/\s+/);

    expect(columnas).to.have.length(cantidad);
  });
};

// Verificar que la página no presente desbordamiento horizontal.

const verificarAncho = () => {
  cy.document().should((documento) => {
    expect(
      documento.documentElement.scrollWidth,
    ).to.be.at.most(
      documento.documentElement.clientWidth,
    );
  });
};

describe('Lecturas para Todos: pruebas funcionales', () => {
  it('E2E-01: Visualiza los indicadores bibliotecarios', () => {
    cy.visit('/');

    cy.contains('h1', 'Lecturas para Todos')
      .should('be.visible');

    cy.get(selector('indicadores-biblioteca'))
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);

    verificarIndicador('Títulos en catálogo', 25);
    verificarIndicador('Géneros literarios', 5);
    verificarIndicador('Ejemplares totales', 85);
    verificarIndicador('Ejemplares disponibles', 69);
    verificarIndicador('Ejemplares prestados', 16);
    verificarIndicador('Usuarios registrados', 10);
    verificarIndicador('Usuarios con préstamos', 8);
    verificarIndicador('Títulos sin disponibilidad', 3);
  });

  it('E2E-02: Explora el catálogo de libros mediante REST', () => {
    abrirCatalogo();

    cy.location('pathname')
      .should('eq', '/libros');

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible');

    cy.get(selector('cantidad-libros'))
      .should('contain.text', '25 libros encontrados');

    obtenerLibro('El hobbit').within(() => {
      cy.contains('J. R. R. Tolkien')
        .should('be.visible');

      cy.contains('ISBN: 9780007458424')
        .should('be.visible');

      cy.contains('Fantasía')
        .should('be.visible');

      cy.get(selector('ver-detalle-libro'))
        .should('have.attr', 'href', '/libros/1');
    });
  });

  it('E2E-03: Filtra todos los géneros literarios', () => {
    abrirCatalogo();

    const generos = [
      'Ciencia ficción',
      'Fantasía',
      'Literatura clásica',
      'Misterio',
      'Romance',
    ];

    cy.get(`${selector('filtro-genero')} option`)
      .should('have.length', 6);

    generos.forEach((genero) => {
      cy.get(selector('filtro-genero'))
        .select(genero);

      cy.get(selector('tarjeta-libro'))
        .should('have.length', 5)
        .each(($tarjeta) => {
          cy.wrap($tarjeta)
            .should('contain.text', genero);
        });

      cy.get(selector('cantidad-libros'))
        .should('contain.text', '5 libros encontrados');

      cy.get(selector('tarjeta-libro'))
        .its('length')
        .should('be.at.most', 10);
    });

    cy.get(selector('filtro-genero'))
      .select('Todos los géneros');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);
  });

  it('E2E-04: Busca libros por título', () => {
    abrirCatalogo();

    cy.get(selector('buscar-libro'))
      .type('El hobbit');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('titulo-libro'))
      .should('have.text', 'El hobbit');

    cy.get(selector('cantidad-libros'))
      .should('contain.text', '1 libro encontrado');

    cy.get(selector('buscar-libro'))
      .clear()
      .type('  Dune  ');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('titulo-libro'))
      .should('have.text', 'Dune');
  });

  it('E2E-05: Busca libros por autor', () => {
    abrirCatalogo();

    cy.get(selector('buscar-libro'))
      .type('Tolkien');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('titulo-libro'))
      .should('have.text', 'El hobbit');

    cy.get(selector('buscar-libro'))
      .clear()
      .type('GABRIEL GARCÍA MÁRQUEZ');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 2);

    obtenerLibro('Cien años de soledad')
      .should('be.visible');

    obtenerLibro('El amor en los tiempos del cólera')
      .should('be.visible');
  });

  it('E2E-06: Gestiona búsquedas de libros sin resultados', () => {
    abrirCatalogo();

    cy.get(selector('buscar-libro'))
      .type('xyz');

    cy.get(selector('tarjeta-libro'))
      .should('not.exist');

    cy.get(selector('cantidad-libros'))
      .should('contain.text', '0 libros encontrados');

    cy.get(selector('estado-vacio'))
      .should('contain.text', 'No se encontraron libros');

    cy.get(selector('buscar-libro')).clear();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.get(selector('estado-vacio'))
      .should('not.exist');
  });

  it('E2E-07: Verifica la disponibilidad de ejemplares', () => {
    abrirCatalogo();

    obtenerLibro('El hobbit').within(() => {
      cy.get(selector('disponibilidad-libro'))
        .should('have.text', 'Disponible');

      cy.get(selector('ejemplares-totales'))
        .should('have.text', '4');

      cy.get(selector('ejemplares-prestados'))
        .should('have.text', '2');

      cy.get(selector('ejemplares-disponibles'))
        .should('have.text', '2');

      cy.get(`${selector('usuarios-prestatarios')} li`)
        .should('have.length', 2);

      cy.contains('Camila González')
        .should('be.visible');

      cy.contains('Matías Rodríguez')
        .should('be.visible');
    });

    obtenerLibro('La historia interminable').within(() => {
      cy.get(selector('disponibilidad-libro'))
        .should('have.text', 'Sin disponibilidad');

      cy.get(selector('ejemplares-totales'))
        .should('have.text', '2');

      cy.get(selector('ejemplares-prestados'))
        .should('have.text', '2');

      cy.get(selector('ejemplares-disponibles'))
        .should('have.text', '0');
    });

    obtenerLibro('El nombre del viento').within(() => {
      cy.get(selector('ejemplares-prestados'))
        .should('have.text', '0');

      cy.get(selector('ejemplares-disponibles'))
        .should('have.text', '3');

      cy.contains('Sin préstamos activos.')
        .should('be.visible');
    });

    // Verificar la consistencia de todos los ejemplares.

    cy.get(selector('tarjeta-libro')).each(($tarjeta) => {
      const total = Number(
        $tarjeta.find(selector('ejemplares-totales')).text(),
      );

      const prestados = Number(
        $tarjeta.find(selector('ejemplares-prestados')).text(),
      );

      const disponibles = Number(
        $tarjeta.find(selector('ejemplares-disponibles')).text(),
      );

      const prestatarios = $tarjeta.find(
        `${selector('usuarios-prestatarios')} li`,
      ).length;

      expect(total).to.equal(prestados + disponibles);
      expect(prestatarios).to.equal(prestados);
      expect(disponibles).to.be.at.least(0);
    });
  });

  it('E2E-08: Consulta el detalle de un libro mediante GraphQL', () => {
    abrirCatalogo();

    obtenerLibro('El hobbit')
      .find(selector('ver-detalle-libro'))
      .click();

    cy.location('pathname')
      .should('eq', '/libros/1');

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

    verificarIndicador('Ejemplares totales', 4);
    verificarIndicador('Ejemplares prestados', 2);
    verificarIndicador('Ejemplares disponibles', 2);

    cy.get(selector('prestatario-detalle-libro'))
      .should('have.length', 2);

    cy.contains(
      selector('prestatario-detalle-libro'),
      'Camila González',
    ).within(() => {
      cy.get(selector('fecha-prestamo'))
        .should('have.text', '01/12/2026')
        .and('have.attr', 'datetime', '2026-12-01');

      cy.get(selector('fecha-devolucion'))
        .should('have.text', '22/12/2026')
        .and('have.attr', 'datetime', '2026-12-22');
    });

    cy.contains(
      selector('prestatario-detalle-libro'),
      'Matías Rodríguez',
    ).within(() => {
      cy.get(selector('fecha-prestamo'))
        .should('have.text', '02/12/2026')
        .and('have.attr', 'datetime', '2026-12-02');

      cy.get(selector('fecha-devolucion'))
        .should('have.text', '23/12/2026')
        .and('have.attr', 'datetime', '2026-12-23');
    });

    cy.get(selector('volver-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);
  });

  it('E2E-09: Consulta un libro sin prestatarios', () => {
    cy.visit('/libros/3');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'El nombre del viento');

    verificarIndicador('Ejemplares totales', 3);
    verificarIndicador('Ejemplares prestados', 0);
    verificarIndicador('Ejemplares disponibles', 3);

    cy.get(selector('prestatario-detalle-libro'))
      .should('not.exist');

    cy.get(selector('estado-vacio'))
      .should('contain.text', 'Sin préstamos activos')
      .and(
        'contain.text',
        'Actualmente ningún usuario tiene este libro en préstamo.',
      );
  });

  it('E2E-10: Consulta un libro sin disponibilidad', () => {
    cy.visit('/libros/4');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'La historia interminable');

    cy.get(selector('disponibilidad-detalle-libro'))
      .should('have.text', 'Sin disponibilidad');

    verificarIndicador('Ejemplares totales', 2);
    verificarIndicador('Ejemplares prestados', 2);
    verificarIndicador('Ejemplares disponibles', 0);

    cy.get(selector('prestatario-detalle-libro'))
      .should('have.length', 2);

    cy.contains('Valentina Muñoz')
      .should('be.visible');

    cy.contains('Sebastián Rojas')
      .should('be.visible');
  });

  it('E2E-11: Gestiona libros inexistentes e identificadores inválidos', () => {
    cy.visit('/libros/999');

    cy.get(selector('estado-vacio'))
      .should(
        'contain.text',
        'El libro solicitado no existe en nuestro catálogo.',
      );

    cy.get(selector('detalle-libro'))
      .should('not.exist');

    const identificadores = [
      'abc',
      '0',
      '-1',
      '1.5',
      '2147483648',
    ];

    identificadores.forEach((id) => {
      cy.visit(`/libros/${id}`);

      cy.get(selector('estado-vacio'))
        .should(
          'contain.text',
          'El identificador del libro no es válido.',
        );

      cy.get(selector('detalle-libro'))
        .should('not.exist');
    });

    cy.get(selector('volver-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);
  });

  it('E2E-12: Explora el catálogo de usuarios mediante REST', () => {
    abrirUsuarios();

    cy.location('pathname')
      .should('eq', '/usuarios');

    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible');

    cy.get(selector('cantidad-usuarios'))
      .should('contain.text', '10 usuarios encontrados');

    cy.get(selector('estado-usuario')).should(($estados) => {
      const estados = [...$estados].map(
        elemento => elemento.textContent.trim(),
      );

      expect(
        estados.filter(
          estado => estado === 'Con préstamos activos',
        ),
      ).to.have.length(8);

      expect(
        estados.filter(
          estado => estado === 'Sin préstamos activos',
        ),
      ).to.have.length(2);
    });

    cy.get(selector('prestamo-usuario'))
      .should('have.length', 16);

    cy.get(selector('tarjeta-usuario')).each(($tarjeta) => {
      const cantidad = Number(
        $tarjeta.find(
          selector('cantidad-prestamos-usuario'),
        ).text(),
      );

      const prestamos = $tarjeta.find(
        selector('prestamo-usuario'),
      ).length;

      expect(cantidad).to.equal(prestamos);
    });
  });

  it('E2E-13: Busca usuarios por nombre y apellido', () => {
    abrirUsuarios();

    const busquedas = [
      ['Camila', 'Camila González'],
      ['González', 'Camila González'],
      ['MATÍAS', 'Matías Rodríguez'],
      ['  Javier  ', 'Javier Soto'],
    ];

    busquedas.forEach(([busqueda, nombre]) => {
      cy.get(selector('buscar-usuario'))
        .clear()
        .type(busqueda);

      cy.get(selector('tarjeta-usuario'))
        .should('have.length', 1);

      cy.get(selector('nombre-usuario'))
        .should('have.text', nombre);

      cy.get(selector('cantidad-usuarios'))
        .should('contain.text', '1 usuario encontrado');
    });
  });

  it('E2E-14: Gestiona búsquedas de usuarios sin resultados', () => {
    abrirUsuarios();

    cy.get(selector('buscar-usuario'))
      .type('xyz');

    cy.get(selector('tarjeta-usuario'))
      .should('not.exist');

    cy.get(selector('cantidad-usuarios'))
      .should('contain.text', '0 usuarios encontrados');

    cy.get(selector('estado-vacio'))
      .should('contain.text', 'No se encontraron usuarios');

    cy.get(selector('buscar-usuario')).clear();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);

    cy.get(selector('estado-vacio'))
      .should('not.exist');
  });

  it('E2E-15: Verifica los libros prestados y sus fechas', () => {
    abrirUsuarios();

    obtenerUsuario('Camila González').within(() => {
      cy.get(selector('estado-usuario'))
        .should('have.text', 'Con préstamos activos');

      cy.get(selector('cantidad-prestamos-usuario'))
        .should('have.text', '2');

      cy.get(selector('prestamo-usuario'))
        .should('have.length', 2);

      cy.contains(
        selector('prestamo-usuario'),
        'El hobbit',
      ).within(() => {
        cy.contains('J. R. R. Tolkien')
          .should('be.visible');

        cy.contains('ISBN: 9780007458424')
          .should('be.visible');

        cy.get(selector('fecha-prestamo-usuario'))
          .should('have.text', '01/12/2026');

        cy.get(selector('fecha-devolucion-usuario'))
          .should('have.text', '22/12/2026');
      });

      cy.contains(
        selector('prestamo-usuario'),
        'Dune',
      ).within(() => {
        cy.contains('Frank Herbert')
          .should('be.visible');

        cy.contains('ISBN: 9780441172719')
          .should('be.visible');

        cy.get(selector('fecha-prestamo-usuario'))
          .should('have.text', '03/12/2026');

        cy.get(selector('fecha-devolucion-usuario'))
          .should('have.text', '24/12/2026');
      });

      cy.contains('Harry Potter y la piedra filosofal')
        .should('not.exist');
    });

    obtenerUsuario('Javier Soto').within(() => {
      cy.get(selector('estado-usuario'))
        .should('have.text', 'Sin préstamos activos');

      cy.get(selector('cantidad-prestamos-usuario'))
        .should('have.text', '0');

      cy.get(selector('prestamo-usuario'))
        .should('not.exist');

      cy.contains('Este usuario no tiene préstamos activos.')
        .should('be.visible');
    });
  });

  it('E2E-16: Consulta el detalle de un usuario mediante GraphQL', () => {
    abrirUsuarios();

    obtenerUsuario('Camila González')
      .find(selector('ver-detalle-usuario'))
      .click();

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    cy.get(selector('detalle-usuario'))
      .should('be.visible');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Camila González');

    cy.get(selector('estado-detalle-usuario'))
      .should('have.text', 'Con préstamos activos');

    verificarIndicador('Préstamos activos', 2);

    cy.get(selector('prestamo-detalle-usuario'))
      .should('have.length', 2);

    cy.contains(
      selector('prestamo-detalle-usuario'),
      'El hobbit',
    ).within(() => {
      cy.get(selector('autor-libro-prestado'))
        .should('have.text', 'J. R. R. Tolkien');

      cy.get(selector('isbn-libro-prestado'))
        .should('contain.text', '9780007458424');

      cy.get(selector('fecha-prestamo'))
        .should('have.text', '01/12/2026')
        .and('have.attr', 'datetime', '2026-12-01');

      cy.get(selector('fecha-devolucion'))
        .should('have.text', '22/12/2026')
        .and('have.attr', 'datetime', '2026-12-22');
    });

    cy.contains(
      selector('prestamo-detalle-usuario'),
      'Dune',
    ).within(() => {
      cy.get(selector('autor-libro-prestado'))
        .should('have.text', 'Frank Herbert');

      cy.get(selector('isbn-libro-prestado'))
        .should('contain.text', '9780441172719');

      cy.get(selector('fecha-prestamo'))
        .should('have.text', '03/12/2026')
        .and('have.attr', 'datetime', '2026-12-03');

      cy.get(selector('fecha-devolucion'))
        .should('have.text', '24/12/2026')
        .and('have.attr', 'datetime', '2026-12-24');
    });

    cy.get(selector('volver-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);
  });

  it('E2E-17: Consulta un usuario sin préstamos activos', () => {
    cy.visit('/usuarios/10');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Javier Soto');

    cy.get(selector('estado-detalle-usuario'))
      .should('have.text', 'Sin préstamos activos');

    verificarIndicador('Préstamos activos', 0);

    cy.get(selector('prestamo-detalle-usuario'))
      .should('not.exist');

    cy.get(selector('estado-vacio'))
      .should(
        'contain.text',
        'Actualmente este usuario no tiene libros en préstamo.',
      );
  });

  it('E2E-18: Gestiona usuarios inexistentes e identificadores inválidos', () => {
    cy.visit('/usuarios/999');

    cy.get(selector('estado-vacio'))
      .should(
        'contain.text',
        'El usuario solicitado no existe en nuestra biblioteca.',
      );

    cy.get(selector('detalle-usuario'))
      .should('not.exist');

    const identificadores = [
      'abc',
      '0',
      '-1',
      '1.5',
      '2147483648',
    ];

    identificadores.forEach((id) => {
      cy.visit(`/usuarios/${id}`);

      cy.get(selector('estado-vacio'))
        .should(
          'contain.text',
          'El identificador del usuario no es válido.',
        );

      cy.get(selector('detalle-usuario'))
        .should('not.exist');
    });

    cy.get(selector('volver-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);
  });

  it('E2E-19: Explora el catálogo de préstamos', () => {
    abrirPrestamos();

    cy.location('pathname')
      .should('eq', '/prestamos');

    cy.contains('h1', 'Préstamos bibliotecarios')
      .should('be.visible');

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '20 préstamos encontrados');

    cy.get(selector('estado-prestamo')).should(($estados) => {
      const estados = [...$estados].map(
        elemento => elemento.textContent.trim(),
      );

      expect(
        estados.filter(estado => estado === 'Activo'),
      ).to.have.length(16);

      expect(
        estados.filter(estado => estado === 'Devuelto'),
      ).to.have.length(4);
    });

    cy.contains(
      selector('tarjeta-prestamo'),
      'Harry Potter y la piedra filosofal',
    ).within(() => {
      cy.get(selector('estado-prestamo'))
        .should('have.text', 'Devuelto');

      cy.get(selector('autor-libro-prestamo'))
        .should('have.text', 'J. K. Rowling');

      cy.get(selector('isbn-libro-prestamo'))
        .should('contain.text', '9788498382662');

      cy.get(selector('usuario-prestamo'))
        .should('have.text', 'Camila González');

      cy.get(`${selector('fecha-prestamo')} time`)
        .should('have.text', '01/11/2026')
        .and('have.attr', 'datetime', '2026-11-01');

      cy.get(`${selector('fecha-devolucion')} time`)
        .should('have.text', '22/11/2026')
        .and('have.attr', 'datetime', '2026-11-22');
    });
  });

  it('E2E-20: Filtra préstamos activos y devueltos', () => {
    abrirPrestamos();

    cy.get(selector('filtro-estado-prestamo'))
      .select('activo');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 16);

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '16 préstamos encontrados');

    cy.get(selector('estado-prestamo')).each(($estado) => {
      cy.wrap($estado).should('have.text', 'Activo');
    });

    cy.get(selector('filtro-estado-prestamo'))
      .select('devuelto');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 4);

    cy.get(selector('cantidad-prestamos'))
      .should('contain.text', '4 préstamos encontrados');

    cy.get(selector('estado-prestamo')).each(($estado) => {
      cy.wrap($estado).should('have.text', 'Devuelto');
    });

    cy.get(selector('filtro-estado-prestamo'))
      .select('Todos los préstamos');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 20);
  });

  it('E2E-21: Navega entre libros, usuarios y préstamos', () => {
    abrirPrestamos();

    cy.contains(
      selector('tarjeta-prestamo'),
      'Harry Potter y la piedra filosofal',
    )
      .find(selector('usuario-prestamo'))
      .click();

    cy.location('pathname')
      .should('eq', '/usuarios/1');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Camila González');

    cy.contains(
      selector('prestamo-detalle-usuario'),
      'El hobbit',
    )
      .find(selector('ver-libro-prestado'))
      .click();

    cy.location('pathname')
      .should('eq', '/libros/1');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'El hobbit');

    cy.contains(
      selector('ver-usuario-prestatario'),
      'Matías Rodríguez',
    ).click();

    cy.location('pathname')
      .should('eq', '/usuarios/2');

    cy.get(selector('nombre-detalle-usuario'))
      .should('have.text', 'Matías Rodríguez');

    cy.get(selector('nav-prestamos')).click();

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 20);

    cy.contains(
      selector('tarjeta-prestamo'),
      'Harry Potter y la piedra filosofal',
    )
      .find(selector('ver-libro-prestamo'))
      .click();

    cy.location('pathname')
      .should('eq', '/libros/2');

    cy.get(selector('titulo-detalle-libro'))
      .should('have.text', 'Harry Potter y la piedra filosofal');
  });

  it('E2E-22: Conserva los filtros mediante Redux', () => {
    abrirCatalogo();

    cy.get(selector('filtro-genero'))
      .select('Fantasía');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 5);

    cy.get(selector('buscar-libro'))
      .type('hobbit');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('nav-usuarios')).click();

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 10);

    cy.get(selector('buscar-usuario'))
      .type('Camila');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 1);

    cy.get(selector('nav-prestamos')).click();

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 20);

    cy.get(selector('filtro-estado-prestamo'))
      .select('devuelto');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 4);

    cy.get(selector('nav-libros')).click();

    cy.get(selector('filtro-genero'))
      .should('have.value', 'Fantasía');

    cy.get(selector('buscar-libro'))
      .should('have.value', 'hobbit');

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 1);

    cy.get(selector('titulo-libro'))
      .should('have.text', 'El hobbit');

    cy.get(selector('nav-usuarios')).click();

    cy.get(selector('buscar-usuario'))
      .should('have.value', 'Camila');

    cy.get(selector('tarjeta-usuario'))
      .should('have.length', 1);

    cy.get(selector('nombre-usuario'))
      .should('have.text', 'Camila González');

    cy.get(selector('nav-prestamos')).click();

    cy.get(selector('filtro-estado-prestamo'))
      .should('have.value', 'devuelto');

    cy.get(selector('tarjeta-prestamo'))
      .should('have.length', 4);
  });

  it('E2E-23: Gestiona rutas inexistentes y retorna al inicio', () => {
    cy.visit('/ruta-inexistente');

    cy.contains('h1', '404 · Página no encontrada')
      .should('be.visible');

    cy.contains(
      'La página que estás buscando no existe o ya no está disponible.',
    ).should('be.visible');

    cy.get('header').should('be.visible');
    cy.get('nav').should('be.visible');
    cy.get('main').should('be.visible');
    cy.get('footer').should('exist');

    cy.get(selector('volver-inicio')).click();

    cy.location('pathname')
      .should('eq', '/');

    cy.contains('h1', 'Lecturas para Todos')
      .should('be.visible');

    cy.get(selector('tarjeta-indicador'))
      .should('have.length', 8);
  });

  it('E2E-24: Conserva el tema oscuro y permite regresar al claro', () => {
    cy.visit('/');

    cy.get(selector('alternar-tema'))
      .should('have.attr', 'aria-pressed', 'false')
      .and('have.attr', 'aria-label', 'Activar tema oscuro');

    cy.get('html').should('not.have.class', 'dark');

    cy.get(selector('alternar-tema')).click();

    cy.get(selector('alternar-tema'))
      .should('have.attr', 'aria-pressed', 'true')
      .and('have.attr', 'aria-label', 'Activar tema claro');

    cy.get('html').should('have.class', 'dark');

    cy.get(`${selector('alternar-tema')} svg circle`)
      .should('exist');

    cy.window().should((ventana) => {
      expect(
        ventana.localStorage.getItem('lecturas-para-todos-tema'),
      ).to.equal('oscuro');
    });

    cy.get(selector('nav-libros')).click();

    cy.get(selector('tarjeta-libro'))
      .should('have.length', 25);

    cy.get('html').should('have.class', 'dark');

    cy.reload();

    cy.get(selector('alternar-tema'))
      .should('have.attr', 'aria-pressed', 'true');

    cy.get('html').should('have.class', 'dark');

    cy.get(selector('alternar-tema')).click();

    cy.get(selector('alternar-tema'))
      .should('have.attr', 'aria-pressed', 'false')
      .and('have.attr', 'aria-label', 'Activar tema oscuro');

    cy.get('html').should('not.have.class', 'dark');

    cy.window().should((ventana) => {
      expect(
        ventana.localStorage.getItem('lecturas-para-todos-tema'),
      ).to.equal('claro');
    });

    cy.reload();

    cy.get('html').should('not.have.class', 'dark');

    cy.get(selector('alternar-tema'))
      .should('have.attr', 'aria-pressed', 'false');
  });

  it('E2E-25: Verifica el diseño responsivo en escritorio', () => {
    cy.viewport(1280, 800);

    cy.visit('/');

    verificarColumnas('indicadores-biblioteca', 4);
    verificarAncho();

    cy.get(selector('nav-libros')).click();

    verificarColumnas('catalogo-libros', 3);
    verificarAncho();

    cy.get(selector('nav-usuarios')).click();

    verificarColumnas('catalogo-usuarios', 2);
    verificarAncho();

    cy.get(selector('nav-prestamos')).click();

    verificarColumnas('catalogo-prestamos', 2);
    verificarAncho();
  });

  it('E2E-26: Verifica el diseño responsivo en tablet', () => {
    cy.viewport(768, 1024);

    cy.visit('/');

    verificarColumnas('indicadores-biblioteca', 2);
    verificarAncho();

    cy.get(selector('nav-libros')).click();

    verificarColumnas('catalogo-libros', 2);
    verificarAncho();

    cy.get(selector('nav-usuarios')).click();

    verificarColumnas('catalogo-usuarios', 1);
    verificarAncho();

    cy.get(selector('nav-prestamos')).click();

    verificarColumnas('catalogo-prestamos', 1);
    verificarAncho();
  });

  it('E2E-27: Verifica el diseño responsivo en móvil', () => {
    cy.viewport(390, 844);

    cy.visit('/');

    verificarColumnas('indicadores-biblioteca', 1);
    verificarAncho();

    cy.get(selector('nav-libros')).click();

    verificarColumnas('catalogo-libros', 1);
    verificarAncho();

    cy.get(selector('nav-usuarios')).click();

    verificarColumnas('catalogo-usuarios', 1);
    verificarAncho();

    cy.get(selector('nav-prestamos')).click();

    verificarColumnas('catalogo-prestamos', 1);
    verificarAncho();

    cy.contains(
      selector('tarjeta-prestamo'),
      'Harry Potter y la piedra filosofal',
    )
      .find(selector('ver-libro-prestamo'))
      .click();

    verificarColumnas('indicadores-detalle-libro', 1);
    verificarAncho();

    cy.get(selector('nav-usuarios')).click();

    obtenerUsuario('Camila González')
      .find(selector('ver-detalle-usuario'))
      .click();

    verificarColumnas('prestamos-detalle-usuario', 1);
    verificarAncho();
  });
});