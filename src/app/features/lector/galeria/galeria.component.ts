import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../core/services/books.service';
import { RatingsService } from '../../../core/services/ratings.service';
import { StarDisplayComponent } from '../../../shared/components/star-rating/star-rating.component';
import { Book } from '../../../shared/models/models';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [RouterLink, CommonModule, StarDisplayComponent],
  template: `
    <div class="row">
      <div class="col-12 mb-4">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">Inicio /</span> Galería
        </h4>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-5">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="mt-2 text-muted">Cargando libros...</p>
      </div>
    }

    @if (error()) {
      <div class="alert alert-danger">
        <i class="bx bx-error me-2"></i>{{ error() }}
      </div>
    }

    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      @for (book of books(); track book.id) {
        <div class="col">
          <div class="card book-card h-100" [routerLink]="['/burritolector/galeria', book.id]">
            @if (book.imagen) {
              <img [src]="imageUrl(book)" class="book-cover card-img-top" [alt]="book.titulo" />
            } @else {
              <div class="book-cover-placeholder">
                <i class="bx bx-book"></i>
              </div>
            }
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <span class="badge bg-label-primary">{{ book.genero }}</span>
              </div>
              <h6 class="card-title mb-1">{{ book.titulo }}</h6>
              <p class="text-muted small mb-2">{{ book.autores }}</p>
              <app-star-display [value]="getRating(book.id)" />
            </div>
          </div>
        </div>
      }
    </div>

    @if (!loading() && books().length === 0 && !error()) {
      <div class="text-center py-5">
        <i class="bx bx-book-open" style="font-size: 4rem; color: #c0c7d0;"></i>
        <p class="mt-3 text-muted">No hay libros disponibles aún.</p>
      </div>
    }
  `
})
export class GaleriaComponent implements OnInit {
  books = signal<Book[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private booksService: BooksService, private ratings: RatingsService) {}

  ngOnInit() {
    this.booksService.getAll().subscribe({
      next: (data) => { this.books.set(data); this.loading.set(false); },
      error: (e) => { this.error.set('Error al cargar libros. Verifica la conexión con el servidor.'); this.loading.set(false); }
    });
  }

  imageUrl(book: Book): string {
    return this.booksService.getImageUrl(book.imagen);
  }

  getRating(bookId: number): number {
    return this.ratings.getUserRating(bookId);
  }
}
