import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../core/services/books.service';
import { Book } from '../../../shared/models/models';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="row mb-4">
      <div class="col-12 d-flex justify-content-between align-items-center">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">Admin /</span> Libros
        </h4>
        <a routerLink="/burritoadministrador/libros/agregar" class="btn btn-primary">
          <i class="bx bx-plus me-1"></i>Agregar libro
        </a>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
    }

    @if (error()) {
      <div class="alert alert-danger">{{ error() }}</div>
    }

    <div class="card">
      <div class="table-responsive">
        <table class="table table-hover">
          <thead class="table-light">
            <tr>
              <th>#</th>
              <th>Portada</th>
              <th>Título</th>
              <th>Autor(es)</th>
              <th>Editorial</th>
              <th>Género</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (book of books(); track book.id) {
              <tr>
                <td>{{ book.id }}</td>
                <td>
                  @if (book.imagen) {
                    <img [src]="imageUrl(book)" alt="" style="width:40px;height:50px;object-fit:cover;border-radius:4px;" />
                  } @else {
                    <div style="width:40px;height:50px;background:#f0f2f4;border-radius:4px;display:flex;align-items:center;justify-content:center;">
                      <i class="bx bx-book text-muted"></i>
                    </div>
                  }
                </td>
                <td class="fw-semibold">{{ book.titulo }}</td>
                <td>{{ book.autores }}</td>
                <td>{{ book.editorial }}</td>
                <td><span class="badge bg-label-primary">{{ book.genero }}</span></td>
                <td>
                  <a [routerLink]="['/burritoadministrador/libros/editar', book.id]"
                     class="btn btn-sm btn-primary me-1">
                    <i class="bx bx-edit-alt me-1"></i>Editar
                  </a>
                  <a [routerLink]="['/burritoadministrador/libros/eliminar', book.id]"
                     class="btn btn-sm btn-danger">
                    <i class="bx bx-trash me-1"></i>Eliminar
                  </a>
                </td>
              </tr>
            }
            @if (!loading() && books().length === 0) {
              <tr>
                <td colspan="7" class="text-center py-4 text-muted">
                  No hay libros registrados. ¡Agrega el primero!
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class LibrosComponent implements OnInit {
  books = signal<Book[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private booksService: BooksService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.booksService.getAll().subscribe({
      next: (data) => { this.books.set(data); this.loading.set(false); },
      error: () => { this.error.set('Error al cargar libros.'); this.loading.set(false); }
    });
  }

  imageUrl(book: Book): string {
    return this.booksService.getImageUrl(book.imagen);
  }
}
