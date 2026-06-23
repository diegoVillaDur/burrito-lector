export interface User {
  id: number;
  nombre: string;
  correo: string;
  rol: 'admin' | 'lector';
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface Book {
  id: number;
  titulo: string;
  autores: string;
  editorial: string;
  genero: string;
  sinopsis: string;
  imagen: string | null;
  creadoEn: string;
  actualizadoEn: string;
}

export interface CreateBookDto {
  titulo: string;
  autores: string;
  editorial: string;
  genero: string;
  sinopsis: string;
}

export interface Rating {
  id: number;
  puntuacion: number;
  libroId: number;
  usuarioId: number;
  libro?: Book;
  usuario?: User;
}

export interface DashboardData {
  lectores: number;
  libros: number;
  promedioRating: number;
}

export interface AffinityEntry {
  titulo: string;
  lector: string;
  suRating: number;
  miRating: number;
  diferencia: number;
}
