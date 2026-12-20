import { gql } from '@apollo/client';

// Consultar el detalle de un libro.
export const DETALLE_LIBRO = gql`
  query DetalleLibro($id: Int!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      genero
      ejemplaresTotales
      ejemplaresPrestados
      ejemplaresDisponibles
      usuariosPrestatarios {
        id
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`;

// Consultar el detalle de un usuario.
export const DETALLE_USUARIO = gql`
  query DetalleUsuario($id: Int!) {
    usuario(id: $id) {
      id
      nombre
      cantidadPrestamosActivos
      prestamosActivos {
        id
        usuarioId
        libroId
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          genero
          ejemplaresTotales
        }
        usuario {
          id
          nombre
        }
      }
    }
  }
`;