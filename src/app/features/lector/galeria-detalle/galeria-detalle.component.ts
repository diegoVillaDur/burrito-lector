import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../core/services/books.service';
import { RatingsService } from '../../../core/services/ratings.service';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { Book } from '../../../shared/models/models';

@Component({
  selector: 'app-galeria-detalle',
  standalone: true,
  imports: [RouterLink, CommonModule, StarRatingComponent],
  template: `
    <div class="row mb-3">
      <div class="col-12">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">
            <a routerLink="/burritolector/galeria" class="text-muted">Galería</a> /
          </span>
          Reseña de Libro
        </h4>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
    }

    @if (book(); as b) {
      <div class="card">
        <div class="card-body">
          <div class="row">
            <!-- Imagen -->
            <div class="col-md-3 mb-3 mb-md-0">
              @if (b.imagen) {
                <img [src]="imageUrl(b)" class="img-fluid rounded" [alt]="b.titulo" style="max-height: 320px; object-fit: cover; width: 100%;" />
              } @else {
                <div class="book-cover-placeholder rounded" style="height: 280px;">
                  <i class="bx bx-book" style="font-size:5rem;color:#c0c7d0;"></i>
                </div>
              }
            </div>

            <!-- Info -->
            <div class="col-md-9">
              <h4 class="mb-1">Reseña de Libro: <strong>{{ b.titulo }}</strong></h4>

              <table class="table table-borderless table-sm w-auto mb-3">
                <tr>
                  <td class="fw-semibold pe-3">Título:</td>
                  <td>{{ b.titulo }}</td>
                </tr>
                <tr>
                  <td class="fw-semibold pe-3">Autores:</td>
                  <td>{{ b.autores }}</td>
                </tr>
                <tr>
                  <td class="fw-semibold pe-3">Editorial:</td>
                  <td>{{ b.editorial }}</td>
                </tr>
                <tr>
                  <td class="fw-semibold pe-3">Género(s):</td>
                  <td>
                    @for (g of genres(b.genero); track g) {
                      <span class="badge bg-label-primary me-1">{{ g }}</span>
                    }
                  </td>
                </tr>
              </table>

              <div class="mb-3">
                <p class="fw-semibold mb-1">Mi puntuación</p>
                <app-star-rating [value]="myRating()" (rated)="onRate(b, $event)" />
                @if (rated()) {
                  <span class="badge bg-success ms-2">¡Guardado!</span>
                }
              </div>
            </div>
          </div>

          <!-- Sinopsis -->
          <hr />
          <h5 class="fw-semibold">Sinopsis</h5>
          <p class="text-body">{{ b.sinopsis }}</p>
        </div>
      </div>
    }
  `
})
export class GaleriaDetalleComponent implements OnInit {
  book = signal<Book | null>(null);
  loading = signal(true);
  myRating = signal(0);
  rated = signal(false);

  constructor(
    private route: ActivatedRoute,
    private booksService: BooksService,
    private ratings: RatingsService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.booksService.getOne(id).subscribe({
      next: (b) => {
        this.book.set(b);
        this.myRating.set(this.ratings.getUserRating(id));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  imageUrl(b: Book): string {
    return this.booksService.getImageUrl(b.imagen);
  }

  genres(genero: string): string[] {
    return genero.split(',').map(g => g.trim());
  }

  onRate(book: Book, rating: number) {
    this.myRating.set(rating);
    this.ratings.setRating(book.id, book.titulo, rating);
    this.rated.set(true);
    setTimeout(() => this.rated.set(false), 2000);
  }
}
