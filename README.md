# 📚 Lecturas para Todos

Aplicación web responsiva para la consulta de información bibliotecaria, desarrollada con React, Vite, React Router, Redux Toolkit, Tailwind CSS y servicios simulados REST y GraphQL.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-225_pruebas-C21325?logo=jest)
![Cypress](https://img.shields.io/badge/Cypress-62_pruebas-17202C?logo=cypress)
![Cobertura Jest](https://img.shields.io/badge/Cobertura_Jest-100%25-brightgreen)
![Cobertura Cypress](https://img.shields.io/badge/Cobertura_Cypress-98.02%25_líneas-brightgreen)
![GitHub Actions](https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/actions/workflows/calidad.yml/badge.svg)

---

## 1. Acceso a la aplicación

| Recurso | Enlace |
|---|---|
| Aplicación publicada | [Lecturas para Todos](https://franciscohenriquezalvarez.github.io/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/) |
| Repositorio GitHub | [Código fuente](https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez) |
| Integración continua | [GitHub Actions](https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/actions) |
| Evidencias | [Documentación visual y técnica](./evidencias/) |

La aplicación se encuentra publicada mediante GitHub Pages y puede utilizarse directamente desde un navegador web.

![Página de inicio](./evidencias/16_github_pages/03_inicio_publicado.png)

---

## 2. Información académica

| Información | Detalle |
|---|---|
| Estudiante | Francisco Henríquez Álvarez |
| Institución | Duoc UC |
| Asignatura | Desarrollo Frontend II |
| Sigla | PFY2202 |
| Bimestre | 09 |
| Semana | 09 |
| Evaluación | Evaluación Final Transversal |
| Proyecto | Lecturas para Todos |

---

## 3. Descripción del proyecto

Lecturas para Todos es una biblioteca virtual que permite consultar el catálogo de libros, los usuarios registrados, los préstamos bibliotecarios y la disponibilidad de ejemplares.

La aplicación centraliza la información mediante una interfaz responsiva, incorporando mecanismos de búsqueda, filtrado, navegación, gestión centralizada del estado y recuperación ante errores de comunicación.

El sistema utiliza servicios REST y GraphQL simulados mediante Mock Service Worker (MSW), reproduciendo la comunicación con servicios externos a partir de un conjunto de datos bibliotecarios de demostración.

El alcance funcional corresponde a un sistema de consulta de información de solo lectura, conforme a los requerimientos de la Evaluación Final Transversal.

---

## 4. Objetivos

### Objetivo general

Desarrollar una aplicación frontend funcional, responsiva y mantenible que permita consultar información bibliotecaria mediante tecnologías modernas de desarrollo web.

### Objetivos específicos

- Implementar componentes reutilizables mediante React.
- Gestionar la navegación mediante React Router.
- Centralizar el estado de la aplicación mediante Redux Toolkit.
- Construir interfaces responsivas mediante Tailwind CSS.
- Integrar servicios simulados REST y GraphQL.
- Implementar mecanismos de búsqueda y filtrado.
- Presentar información relacionada con libros, usuarios y préstamos.
- Gestionar estados de carga, errores y ausencia de resultados.
- Implementar mecanismos de recuperación ante errores.
- Validar el funcionamiento mediante pruebas automatizadas.
- Medir y verificar la cobertura del código.
- Automatizar los controles de calidad mediante GitHub Actions.
- Publicar la aplicación mediante GitHub Pages.

---

## 5. Funcionalidades

### 5.1. Página de inicio

Presenta un resumen general de la biblioteca mediante ocho indicadores:

- Títulos en catálogo.
- Géneros literarios.
- Ejemplares totales.
- Ejemplares disponibles.
- Ejemplares prestados.
- Usuarios registrados.
- Usuarios con préstamos activos.
- Títulos sin disponibilidad.

Incluye accesos directos al catálogo de libros y a la consulta de usuarios.

### 5.2. Catálogo de libros

Permite consultar los libros disponibles en la biblioteca mediante:

- Visualización de títulos y autores.
- Identificación mediante ISBN.
- Clasificación por género literario.
- Búsqueda por título o autor.
- Filtrado por género.
- Consulta de disponibilidad.
- Visualización de ejemplares totales, prestados y disponibles.
- Acceso al detalle individual de cada libro.

### 5.3. Detalle de libros

Presenta información individual obtenida mediante consultas GraphQL:

- Título.
- Autor.
- ISBN.
- Género literario.
- Estado de disponibilidad.
- Cantidad total de ejemplares.
- Cantidad de ejemplares prestados.
- Cantidad de ejemplares disponibles.
- Usuarios que mantienen ejemplares en préstamo.
- Fechas de préstamo y devolución.

### 5.4. Consulta de usuarios

Permite visualizar los usuarios registrados en la biblioteca mediante:

- Listado de usuarios.
- Búsqueda por nombre.
- Información sobre préstamos activos.
- Acceso al detalle individual de cada usuario.

### 5.5. Detalle de usuarios

Presenta información obtenida mediante GraphQL sobre los préstamos asociados a cada usuario:

- Identificación del usuario.
- Libros asociados a sus préstamos.
- Títulos y autores.
- ISBN.
- Fechas de préstamo.
- Fechas de devolución.
- Estado de los préstamos.

### 5.6. Consulta de préstamos

Permite consultar los registros bibliotecarios mediante:

- Listado general de préstamos.
- Identificación del usuario y del libro.
- Información bibliográfica.
- Fecha de préstamo.
- Fecha de devolución.
- Estado del préstamo.
- Filtrado de préstamos activos y devueltos.

### 5.7. Tema claro y oscuro

La aplicación incorpora un selector visual mediante iconos de sol y luna.

La preferencia del usuario se gestiona mediante Redux Toolkit y se conserva utilizando localStorage, permitiendo mantener el tema seleccionado al recargar la aplicación.

### 5.8. Gestión de estados y recuperación

Los componentes presentan estados diferenciados para:

- Carga de información.
- Resultados disponibles.
- Ausencia de resultados.
- Errores de comunicación.
- Recursos inexistentes.
- Recuperación mediante reintentos.

La navegación incorpora una página personalizada para rutas inexistentes.

---

## 6. Datos bibliotecarios

La aplicación utiliza un conjunto de datos simulados y relacionados entre sí.

| Indicador | Cantidad |
|---|---:|
| Títulos en catálogo | 25 |
| Géneros literarios | 5 |
| Usuarios registrados | 10 |
| Ejemplares totales | 85 |
| Ejemplares disponibles | 69 |
| Ejemplares prestados | 16 |
| Préstamos registrados | 20 |
| Préstamos activos | 16 |
| Préstamos devueltos | 4 |
| Usuarios con préstamos activos | 8 |
| Títulos sin disponibilidad | 3 |

### Géneros literarios

| Género | Cantidad de títulos |
|---|---:|
| Fantasía | 5 |
| Ciencia ficción | 5 |
| Misterio | 5 |
| Romance | 5 |
| Literatura clásica | 5 |
| **Total** | **25** |

La disponibilidad de ejemplares y los indicadores bibliotecarios se calculan a partir de los datos relacionados de libros, usuarios y préstamos.

Esta organización mantiene la coherencia de la información presentada en los diferentes módulos.

---

## 7. Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Estilos y presentación visual |
| JavaScript | Lógica de programación |
| React | Construcción de interfaces mediante componentes |
| Vite | Entorno de desarrollo y compilación |
| React Router | Navegación y gestión de rutas |
| Redux Toolkit | Gestión centralizada del estado |
| React Redux | Integración de Redux con React |
| Tailwind CSS | Diseño responsivo y estilos |
| Fetch API | Comunicación con servicios REST |
| Apollo Client | Comunicación con servicios GraphQL |
| GraphQL | Consultas de información relacionada |
| Mock Service Worker | Simulación de servicios |
| Jest | Pruebas automatizadas y cobertura |
| React Testing Library | Pruebas de componentes e integración |
| Cypress | Pruebas funcionales End-to-End |
| Istanbul | Instrumentación y medición de cobertura |
| NYC | Generación de informes y validación de cobertura |
| Babel | Transformación de código para pruebas |
| ESLint | Análisis estático y calidad del código |
| Git | Control de versiones |
| GitHub | Repositorio de código fuente |
| GitHub Actions | Integración continua |
| GitHub Pages | Publicación de la aplicación |
| npm | Gestión de dependencias |

---

## 8. Arquitectura de la aplicación

El proyecto utiliza una arquitectura modular que separa la presentación, la navegación, la gestión del estado, los servicios, los datos y las pruebas automatizadas.

```mermaid
flowchart TD
    A[Usuario] --> B[Interfaz React]
    B --> C[React Router]
    C --> D[Páginas y componentes]

    D --> E[Redux Toolkit]
    E --> F[Servicio REST - Fetch API]
    D --> G[Apollo Client - GraphQL]

    F --> H[Mock Service Worker]
    G --> H

    H --> I[Datos bibliotecarios]
    H --> J[Funciones de procesamiento]

    J --> I

    E --> K[Preferencias y filtros]
    K --> L[localStorage para el tema]

    M[Tailwind CSS] --> B
```

### Separación de responsabilidades

| Capa | Responsabilidad |
|---|---|
| Presentación | Componentes y páginas React |
| Navegación | Rutas y parámetros mediante React Router |
| Estado | Información compartida, filtros y tema mediante Redux |
| Servicios REST | Consultas mediante Fetch API |
| Servicios GraphQL | Consultas mediante Apollo Client |
| Simulación | Interceptación de solicitudes mediante MSW |
| Datos | Información bibliotecaria de demostración |
| Utilidades | Procesamiento y relación de información |
| Pruebas | Validación funcional, integración y cobertura |

---

## 9. Estructura del proyecto

```text
LecturasParaTodos_Semana09/
├── .github/
│   └── workflows/
│       └── calidad.yml
├── cypress/
│   ├── e2e/
│   │   ├── concurrencia.cy.js
│   │   ├── inicializacion.cy.js
│   │   ├── integracion-rest.cy.js
│   │   ├── lecturasparatodos.cy.js
│   │   ├── navegacion.cy.js
│   │   ├── recuperacion.cy.js
│   │   └── validacion-datos.cy.js
│   └── support/
│       └── e2e.js
├── evidencias/
├── public/
│   ├── 404.html
│   ├── favicon.svg
│   └── mockServiceWorker.js
├── scripts/
│   └── cobertura-e2e.cjs
├── src/
│   ├── components/
│   ├── data/
│   ├── graphql/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── test/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .nycrc.json
├── babel.config.cjs
├── cypress.config.js
├── eslint.config.js
├── index.html
├── jest.config.cjs
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## 10. Navegación mediante React Router

La aplicación utiliza React Router para gestionar la navegación entre módulos y las rutas parametrizadas.

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | Inicio | Resumen general de la biblioteca |
| `/libros` | Libros | Catálogo bibliotecario |
| `/libros/:id` | DetalleLibro | Información individual de un libro |
| `/usuarios` | Usuarios | Listado de usuarios |
| `/usuarios/:id` | DetalleUsuario | Información individual de un usuario |
| `/prestamos` | Prestamos | Consulta de préstamos |
| `*` | NotFound | Página para rutas inexistentes |

Las rutas parametrizadas permiten consultar recursos individuales utilizando sus identificadores.

La configuración de navegación considera la ruta base del repositorio y un mecanismo de recuperación de rutas directas mediante el archivo `404.html` de GitHub Pages.

---

## 11. Gestión del estado mediante Redux Toolkit

La aplicación centraliza el estado compartido mediante Redux Toolkit y React Redux.

### Organización del estado

| Módulo | Responsabilidad |
|---|---|
| `bibliotecaSlice.js` | Información bibliotecaria, solicitudes, estados de carga y errores |
| `filtrosSlice.js` | Géneros, búsquedas y filtros de préstamos |
| `temaSlice.js` | Preferencia de tema claro y oscuro |
| `store.js` | Configuración centralizada del almacenamiento |

La gestión del estado permite conservar los filtros durante la navegación, reutilizar información y mantener la coherencia entre los diferentes componentes.

Las solicitudes asíncronas incorporan controles para evitar que respuestas desactualizadas sobrescriban información correspondiente a consultas más recientes.

---

## 12. Integración de servicios REST

La comunicación REST se implementa mediante Fetch API.

Las solicitudes son interceptadas mediante Mock Service Worker, utilizando datos bibliotecarios simulados.

### Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/resumen` | Indicadores generales |
| GET | `/api/generos` | Géneros literarios |
| GET | `/api/libros` | Catálogo de libros |
| GET | `/api/libros?genero=...` | Libros filtrados por género |
| GET | `/api/libros/:id` | Información individual de un libro |
| GET | `/api/usuarios` | Listado de usuarios |
| GET | `/api/usuarios/:id` | Información individual de un usuario |
| GET | `/api/prestamos` | Listado de préstamos |
| GET | `/api/prestamos?estado=...` | Préstamos filtrados por estado |

### Características del servicio REST

- Consultas asíncronas.
- Validación de respuestas HTTP.
- Gestión de errores.
- Caché en memoria.
- Reutilización de solicitudes pendientes.
- Control de concurrencia.
- Cancelación lógica del consumo de solicitudes mediante AbortController.
- Recuperación mediante reintentos.
- Protección frente a respuestas desactualizadas.

---

## 13. Integración de servicios GraphQL

La aplicación utiliza Apollo Client para consultar información relacionada mediante GraphQL.

| Operación | Descripción |
|---|---|
| `DetalleLibro` | Información bibliográfica, disponibilidad y usuarios asociados a préstamos activos |
| `DetalleUsuario` | Información individual del usuario y préstamos asociados |

Las consultas utilizan identificadores parametrizados para recuperar los recursos correspondientes.

Apollo Client proporciona mecanismos de gestión de consultas, caché, estados de carga, errores y recuperación mediante nuevas solicitudes.

---

## 14. Simulación de servicios mediante MSW

Mock Service Worker permite reproducir el comportamiento de servicios REST y GraphQL mediante la interceptación de solicitudes.

### Organización

| Archivo | Responsabilidad |
|---|---|
| `src/mocks/handlers.js` | Definición de respuestas REST y GraphQL |
| `src/mocks/browser.js` | Configuración de la simulación en el navegador |
| `src/mocks/server.js` | Configuración de la simulación para pruebas |
| `public/mockServiceWorker.js` | Service Worker utilizado en el navegador |

La reutilización de los manejadores permite mantener la coherencia entre la aplicación y las pruebas automatizadas.

Los escenarios de prueba incluyen respuestas correctas, errores HTTP, errores GraphQL, recursos inexistentes, resultados vacíos y respuestas con demoras controladas.

---

## 15. Diseño responsivo

La interfaz se desarrolla mediante Tailwind CSS, adaptando la distribución de componentes a diferentes dimensiones de pantalla.

| Dispositivo | Resolución de referencia | Distribución del catálogo |
|---|---|---|
| Escritorio | 1280 × 720 | Tres columnas |
| Tablet | 768 × 1024 | Dos columnas |
| Móvil | 390 × 844 | Una columna |

El diseño incorpora:

- Menú de navegación adaptable.
- Tarjetas reutilizables.
- Distribución flexible de contenido.
- Filtros adaptados a pantallas pequeñas.
- Jerarquía visual consistente.
- Tema claro y oscuro.
- Etiquetas accesibles.
- Indicadores visuales de disponibilidad.
- Estados diferenciados de carga y error.

Las evidencias de responsividad se encuentran en:

[Ver evidencias de diseño responsivo](./evidencias/11_responsividad/)

### Compatibilidad entre navegadores

Se realizó una validación manual comparativa en Microsoft Edge y Google Chrome, utilizando la aplicación en el entorno local de desarrollo. Las capturas muestran ambos navegadores simultáneamente, con resultados visuales y datos consistentes en los escenarios revisados.

| Escenario verificado | Microsoft Edge | Google Chrome | Evidencia |
|---|---|---|---|
| Página de inicio e indicadores | Correcto | Correcto | [Captura](./evidencias/18_compatibilidad_navegadores/01_inicio_edge_chrome.png) |
| Catálogo de libros y filtros visibles | Correcto | Correcto | [Captura](./evidencias/18_compatibilidad_navegadores/02_catalogo_edge_chrome.png) |
| Detalle de libro y disponibilidad | Correcto | Correcto | [Captura](./evidencias/18_compatibilidad_navegadores/03_detalle_libro_edge_chrome.png) |
| Detalle de libro en tema oscuro | Correcto | Correcto | [Captura](./evidencias/18_compatibilidad_navegadores/04_tema_oscuro_edge_chrome.png) |

![Comparación de la página de inicio en Edge y Chrome](./evidencias/18_compatibilidad_navegadores/01_inicio_edge_chrome.png)

![Comparación del catálogo en Edge y Chrome](./evidencias/18_compatibilidad_navegadores/02_catalogo_edge_chrome.png)

![Comparación del detalle de libro en Edge y Chrome](./evidencias/18_compatibilidad_navegadores/03_detalle_libro_edge_chrome.png)

![Comparación del tema oscuro en Edge y Chrome](./evidencias/18_compatibilidad_navegadores/04_tema_oscuro_edge_chrome.png)

La comprobación manual complementa las pruebas automatizadas de Cypress ejecutadas en Google Chrome.

[Ver evidencias de compatibilidad entre navegadores](./evidencias/18_compatibilidad_navegadores/)

---

## 16. Requisitos de instalación

El entorno utilizado para el desarrollo y la validación corresponde a:

| Herramienta | Versión |
|---|---|
| Node.js | 24.21.0 |
| npm | 11.19.0 |
| React | 19 |
| Vite | 8.4.4 |
| Jest | 30 |
| Cypress | 16.6.0 |
| Google Chrome | 159 |

Se requiere Git, Node.js y npm para ejecutar el proyecto localmente.

Google Chrome se utiliza para la ejecución de las pruebas Cypress.

---

## 17. Instalación y ejecución local

### 17.1. Clonar el repositorio

```bash
git clone https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez.git
```

### 17.2. Acceder al directorio

```bash
cd Bimestre_09_DFII_EFT_S9_FranciscoHenriquez
```

### 17.3. Instalar las dependencias

```bash
npm ci
```

### 17.4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

### 17.5. Acceder a la aplicación

Abrir en el navegador:

```text
http://localhost:5173/
```

La simulación de servicios se inicializa automáticamente mediante Mock Service Worker.

---

## 18. Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm ci` | Instalación reproducible de dependencias |
| `npm run dev` | Iniciar el servidor de desarrollo |
| `npm run build` | Compilar la aplicación para producción |
| `npm run preview` | Visualizar la compilación de producción |
| `npm run lint` | Analizar la calidad del código |
| `npm run test` | Ejecutar las pruebas Jest |
| `npm run test:coverage` | Ejecutar Jest y generar cobertura |
| `npm run build:coverage` | Compilar la aplicación instrumentada |
| `npm run preview:coverage` | Iniciar el servidor para pruebas E2E |
| `npm run test:e2e` | Ejecutar Cypress y verificar cobertura |
| `npm run coverage:clean` | Limpiar los resultados de cobertura E2E |
| `npm run coverage:complete` | Completar el inventario de archivos de cobertura |
| `npm run coverage:report` | Generar informes de cobertura E2E |
| `npm run coverage:check` | Validar los umbrales de cobertura E2E |
| `npm audit` | Auditar todas las dependencias |
| `npm audit --omit=dev` | Auditar las dependencias de producción |
| `npm run deploy` | Compilar y publicar mediante GitHub Pages |

---

## 19. Pruebas automatizadas con Jest

Las pruebas automatizadas se implementan mediante Jest y React Testing Library.

La estrategia de pruebas considera componentes, páginas, servicios, gestión del estado, consultas GraphQL, navegación y recuperación ante errores.

### 19.1. Ejecución

```bash
npm run test:coverage
```

### 19.2. Resultados

| Indicador | Resultado |
|---|---:|
| Suites ejecutadas | 13 |
| Suites aprobadas | 13 |
| Pruebas ejecutadas | 225 |
| Pruebas aprobadas | 225 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100 % |

### 19.3. Cobertura

| Métrica | Resultado |
|---|---:|
| Statements | 100 % |
| Branches | 100 % |
| Functions | 100 % |
| Lines | 100 % |

La cobertura corresponde al conjunto de archivos definido en la configuración de Jest.

El proyecto establece un umbral automatizado del 95 % para cada métrica, superando el requisito de cobertura superior al 70 % establecido en la evaluación.

### 19.4. Informe de cobertura

El informe HTML generado localmente se encuentra en:

```text
coverage/index.html
```

Las evidencias y los informes correspondientes a la validación del proyecto se encuentran en:

[Ver evidencias Jest](./evidencias/12_jest/)

![Cobertura Jest](./evidencias/12_jest/05_cobertura_grafica_jest.png)

---

## 20. Pruebas End-to-End con Cypress

Las pruebas Cypress validan el comportamiento de la aplicación mediante Google Chrome en modalidad headless.

Se consideran escenarios funcionales, navegación, responsividad, recuperación, concurrencia, inicialización e integración con los servicios REST.

### 20.1. Ejecución

Compilar la aplicación instrumentada:

```bash
npm run build:coverage
```

Iniciar el servidor de pruebas:

```bash
npm run preview:coverage
```

Desde una segunda terminal, ubicada en el directorio del proyecto:

```bash
npm run test:e2e
```

El comando ejecuta las pruebas, genera los informes de cobertura y valida automáticamente los umbrales establecidos.

### 20.2. Organización de las pruebas

| Archivo | Pruebas aprobadas |
|---|---:|
| `concurrencia.cy.js` | 4 |
| `inicializacion.cy.js` | 2 |
| `integracion-rest.cy.js` | 8 |
| `lecturasparatodos.cy.js` | 27 |
| `navegacion.cy.js` | 6 |
| `recuperacion.cy.js` | 9 |
| `validacion-datos.cy.js` | 6 |
| **Total** | **62** |

La suite Cypress comprende 54 pruebas de comportamiento e interacción con la aplicación y 8 pruebas de integración REST ejecutadas desde el navegador.

### 20.3. Resultados

| Indicador | Resultado |
|---|---:|
| Archivos de pruebas ejecutados | 7 |
| Archivos aprobados | 7 |
| Pruebas ejecutadas | 62 |
| Pruebas aprobadas | 62 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100 % |

### 20.4. Cobertura de código

La cobertura se obtiene mediante instrumentación Istanbul y recopilación de información durante la ejecución de Cypress.

NYC consolida los resultados y genera los informes correspondientes.

| Métrica | Elementos cubiertos | Total | Cobertura |
|---|---:|---:|---:|
| Statements | 300 | 306 | 98,03 % |
| Branches | 160 | 172 | 93,02 % |
| Functions | 142 | 146 | 97,26 % |
| Lines | 298 | 304 | 98,02 % |

Los resultados corresponden a la ejecución completa de la suite Cypress, incluyendo las pruebas de integración REST.

El proyecto establece un umbral automatizado del 51 % para cada métrica, garantizando una cobertura superior al 50 % requerido por la evaluación.

La medición considera los archivos JavaScript y JSX de la aplicación, diferenciando el código funcional de los archivos de pruebas.

### 20.5. Informes generados

```text
coverage-e2e/
├── index.html
├── coverage-final.json
├── coverage-summary.json
└── lcov.info
```

Las evidencias se encuentran en:

[Ver evidencias Cypress](./evidencias/13_cypress/)

![Cobertura Cypress](./evidencias/13_cypress/05_cobertura_global_cypress.png)

---

## 21. Resumen de validación automatizada

| Herramienta | Suites o archivos | Pruebas aprobadas | Pruebas fallidas |
|---|---:|---:|---:|
| Jest | 13 | 225 | 0 |
| Cypress | 7 | 62 | 0 |
| **Total** | **20** | **287** | **0** |

### Comparación de cobertura

| Métrica | Jest | Cypress |
|---|---:|---:|
| Statements | 100 % | 98,03 % |
| Branches | 100 % | 93,02 % |
| Functions | 100 % | 97,26 % |
| Lines | 100 % | 98,02 % |

Las mediciones de Jest y Cypress corresponden a estrategias y ámbitos de instrumentación diferentes, por lo que se presentan de manera independiente.

Ambas herramientas superan los umbrales de cobertura establecidos para la evaluación.

---

## 22. Recuperación ante errores

La aplicación incorpora mecanismos de recuperación que permiten restablecer la consulta de información después de errores de comunicación.

Los escenarios automatizados consideran:

- Errores en servicios REST.
- Errores en consultas GraphQL.
- Errores durante la inicialización.
- Solicitudes concurrentes.
- Respuestas desactualizadas.
- Recursos inexistentes.
- Resultados vacíos.
- Reintentos exitosos.

### Recuperación REST

| Error controlado | Recuperación |
|---|---|
| ![Error REST](./evidencias/14_recuperacion_errores/01_error_rest.png) | ![Recuperación REST](./evidencias/14_recuperacion_errores/02_recuperacion_rest.png) |

### Recuperación GraphQL

| Error controlado | Recuperación |
|---|---|
| ![Error GraphQL](./evidencias/14_recuperacion_errores/03_error_graphql.png) | ![Recuperación GraphQL](./evidencias/14_recuperacion_errores/04_recuperacion_graphql.png) |

Las pruebas verifican tanto la presentación del error como el restablecimiento de la información mediante los mecanismos de recuperación implementados.

---

## 23. Calidad del código

El proyecto incorpora ESLint para verificar la consistencia y calidad del código fuente.

### Validación estática

```bash
npm run lint -- --max-warnings=0
```

### Auditoría de dependencias

```bash
npm audit
npm audit --omit=dev
```

### Resultados de validación

| Control | Resultado |
|---|---|
| Errores ESLint | 0 |
| Advertencias ESLint | 0 |
| Vulnerabilidades detectadas en la auditoría general | 0 |
| Vulnerabilidades detectadas en dependencias de producción | 0 |
| Compilación de producción | Exitosa |
| Pruebas Jest | 225 aprobadas |
| Pruebas Cypress | 62 aprobadas |
| Validación de cobertura Jest | Exitosa |
| Validación de cobertura Cypress | Exitosa |

Los resultados corresponden a las auditorías y validaciones ejecutadas para la entrega del proyecto.

### Buenas prácticas aplicadas

- Separación de responsabilidades.
- Componentes reutilizables.
- Organización modular.
- Gestión centralizada del estado.
- Reutilización de servicios.
- Manejo de errores.
- Control de solicitudes concurrentes.
- Persistencia de preferencias.
- Instalación reproducible mediante package-lock.json.
- Pruebas automatizadas.
- Control de versiones.
- Integración continua.

[Ver evidencias de calidad del código](./evidencias/17_calidad_codigo/)

---

## 24. Integración continua mediante GitHub Actions

El proyecto incorpora un workflow de integración continua definido en:

```text
.github/workflows/calidad.yml
```

El workflow se ejecuta mediante:

- Push sobre la rama main.
- Pull requests dirigidos a main.
- Ejecución manual.

### Validaciones automatizadas

1. Descarga del repositorio.
2. Configuración de Node.js.
3. Instalación reproducible de dependencias.
4. Análisis estático mediante ESLint.
5. Auditoría general de dependencias.
6. Auditoría de dependencias de producción.
7. Ejecución de Jest.
8. Validación de cobertura Jest.
9. Verificación de Chrome y Cypress.
10. Compilación instrumentada.
11. Ejecución de Cypress.
12. Generación y validación de cobertura E2E.
13. Compilación de producción.
14. Verificación del aislamiento de mecanismos de prueba.
15. Verificación de recursos de producción.
16. Almacenamiento de informes y registros.

### Resultado de la validación remota

| Control | Resultado |
|---|---|
| Workflow | Calidad de código - Lecturas para Todos |
| Rama | main |
| Ejecución | Exitosa |
| Duración de la primera ejecución | 2 minutos y 7 segundos |
| Pruebas Jest | 225 aprobadas |
| Cobertura Jest | 100 % |
| Pruebas Cypress | 62 aprobadas |
| Cobertura de líneas Cypress | 98,02 % |
| Auditorías de dependencias | 0 vulnerabilidades detectadas |
| Compilación de producción | Exitosa |

### Artefactos generados

| Artefacto | Contenido |
|---|---|
| `cobertura-jest` | Informes de cobertura Jest |
| `cobertura-cypress` | Informes de cobertura Cypress |
| `registro-vite` | Registro del servidor utilizado durante las pruebas |

Los resultados de la primera ejecución pueden consultarse en:

[Ver ejecución exitosa de GitHub Actions](https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/actions/runs/50585678584)

![Workflow exitoso](./evidencias/15_github_actions/01_workflow_exitoso.png)

[Ver evidencias de integración continua](./evidencias/15_github_actions/)

---

## 25. Compilación y publicación

### Compilación de producción

```bash
npm run build
```

Los archivos compilados se generan en:

```text
dist/
```

La compilación de producción mantiene separados los mecanismos de instrumentación y control utilizados durante las pruebas automatizadas.

Las validaciones de integración continua comprueban:

- Ausencia de instrumentación de cobertura en producción.
- Ausencia de los mecanismos de control exclusivos de las pruebas.
- Disponibilidad del archivo index.html.
- Disponibilidad del archivo 404.html.
- Disponibilidad del favicon.
- Disponibilidad del Service Worker.
- Ausencia de mapas de código fuente en la compilación de producción.

### Publicación mediante GitHub Pages

```bash
npm run deploy
```

El comando realiza la compilación y publica los recursos mediante la rama gh-pages.

### Configuración de publicación

| Parámetro | Configuración |
|---|---|
| Plataforma | GitHub Pages |
| Rama de código fuente | main |
| Rama de publicación | gh-pages |
| Directorio de publicación | / (root) |
| Protocolo | HTTPS |
| Estado del despliegue | Exitoso |

La aplicación publicada fue revisada funcionalmente desde el navegador.

[Acceder a Lecturas para Todos](https://franciscohenriquezalvarez.github.io/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/)

![Despliegue exitoso](./evidencias/16_github_pages/02_despliegue_exitoso.png)

[Ver evidencias de publicación](./evidencias/16_github_pages/)

---

## 26. Evidencias del proyecto

Las evidencias se organizan por módulo funcional y etapa de validación.

| Carpeta | Contenido |
|---|---|
| [01_inicio](./evidencias/01_inicio/) | Página de inicio e indicadores |
| [02_catalogo](./evidencias/02_catalogo/) | Catálogo y filtros |
| [03_pruebas_catalogo](./evidencias/03_pruebas_catalogo/) | Validación del catálogo |
| [04_detalle_libros](./evidencias/04_detalle_libros/) | Información individual de libros |
| [05_pruebas_detalle_libro](./evidencias/05_pruebas_detalle_libro/) | Validación del detalle de libros |
| [06_usuarios](./evidencias/06_usuarios/) | Consulta de usuarios |
| [07_pruebas_usuarios](./evidencias/07_pruebas_usuarios/) | Validación del módulo de usuarios |
| [08_detalle_usuario](./evidencias/08_detalle_usuario/) | Información individual de usuarios |
| [09_pruebas_detalle_usuario](./evidencias/09_pruebas_detalle_usuario/) | Validación del detalle de usuarios |
| [10_prestamos](./evidencias/10_prestamos/) | Consulta y filtrado de préstamos |
| [11_responsividad](./evidencias/11_responsividad/) | Diseño adaptable y tema oscuro |
| [12_jest](./evidencias/12_jest/) | Pruebas Jest e informes de cobertura |
| [13_cypress](./evidencias/13_cypress/) | Pruebas Cypress e informes de cobertura |
| [14_recuperacion_errores](./evidencias/14_recuperacion_errores/) | Recuperación REST y GraphQL |
| [15_github_actions](./evidencias/15_github_actions/) | Integración continua |
| [16_github_pages](./evidencias/16_github_pages/) | Publicación de la aplicación |
| [17_calidad_codigo](./evidencias/17_calidad_codigo/) | ESLint, auditorías y compilación |
| [18_compatibilidad_navegadores](./evidencias/18_compatibilidad_navegadores/) | Validación manual comparativa en Microsoft Edge y Google Chrome |

---

## 27. Conclusiones

Lecturas para Todos integra los conocimientos y las competencias desarrolladas durante la asignatura Desarrollo Frontend II mediante una aplicación web funcional, responsiva y organizada.

La implementación combina React, React Router, Redux Toolkit y Tailwind CSS con servicios simulados REST y GraphQL, permitiendo consultar información bibliotecaria mediante una interfaz consistente y adaptable.

La estrategia de validación automatizada comprende 287 pruebas aprobadas, distribuidas entre Jest y Cypress, con resultados de cobertura superiores a los umbrales establecidos en la evaluación.

La integración continua mediante GitHub Actions permite verificar automáticamente la calidad del código, las dependencias, las pruebas, la cobertura y la compilación de producción.

La validación manual comparativa en Microsoft Edge y Google Chrome confirmó la consistencia visual y de los datos en la página de inicio, el catálogo y el detalle de libro, incluyendo la presentación en tema oscuro.

La publicación mediante GitHub Pages proporciona acceso directo a la aplicación y facilita la revisión de sus funcionalidades.

---

**Lecturas para Todos — Sistema de consulta bibliotecaria.**
