import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../core/services/books.service';
import { Book } from '../../../shared/models/models';

@Component({
  selector: 'app-libros-eliminar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="row mb-4">
      <div class="col-12">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">
            <a routerLink="/burritoadministrador/libros" class="text-muted">Libros</a> /
          </span>
          Eliminar
        </h4>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-4"><div class="spinner-border text-danger"></div></div>
    }

    @if (book(); as b) {
      <div class="alert alert-danger d-flex align-items-center mb-4" role="alert">
        <i class="bx bx-error-circle bx-sm me-2"></i>
        <div>
          <strong>¡Atención!</strong> Estás a punto de eliminar este libro permanentemente.
          Esta acción no se puede deshacer.
        </div>
      </div>

      <div class="card border-danger">
        <div class="card-header bg-label-danger">
          <h5 class="mb-0 text-danger">
            <i class="bx bx-trash me-2"></i>Confirmar eliminación
          </h5>
        </div>
        <div class="card-body">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label text-muted">Título</label>
              <input type="text" class="form-control" [value]="b.titulo" readonly />
            </div>
            <div class="col-md-6">
              <label class="form-label text-muted">Autores</label>
              <input type="text" class="form-control" [value]="b.autores" readonly />
            </div>
            <div class="col-md-6">
              <label class="form-label text-muted">Editorial</label>
              <input type="text" class="form-control" [value]="b.editorial" readonly />
            </div>
            <div class="col-md-6">
              <label class="form-label text-muted">Género</label>
              <input type="text" class="form-control" [value]="b.genero" readonly />
            </div>
            <div class="col-md-6">
              <label class="form-label text-muted">Sinopsis</label>
              <textarea class="form-control" [value]="b.sinopsis" readonly rows="5"></textarea>
            </div>
            <div class="col-md-6">
              <label class="form-label text-muted">Imagen actual</label>
              @if (b.imagen) {
                <img [src]="imageUrl(b)" alt="portada" class="img-thumbnail d-block" style="max-height: 200px;" />
              } @else {
                <div class="text-muted small">Sin imagen</div>
              }
            </div>
          </div>

          @if (error()) {
            <div class="alert alert-danger mt-3">{{ error() }}</div>
          }

          <hr class="my-4" />

          <div class="d-flex gap-2">
            <button type="button" class="btn btn-danger" (click)="onDelete()" [disabled]="deleting()">
              <span *ngIf="deleting()" class="spinner-border spinner-border-sm me-1"></span>
              <i *ngIf="!deleting()" class="bx bx-trash me-1"></i>
              Eliminar definitivamente
            </button>
            <a routerLink="/burritoadministrador/libros" class="btn btn-secondary">
              Cancelar
            </a>
          </div>
        </div>
      </div>
    }
  `
})
export class LibrosEliminarComponent implements OnInit {
  book = signal<Book | null>(null);
  loading = signal(true);
  deleting = signal(false);
  error = signal('');

  constructor(
    private booksService: BooksService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.booksService.getOne(id).subscribe({
      next: (b) => { this.book.set(b); this.loading.set(false); },
      error: () => { this.error.set('Libro no encontrado.'); this.loading.set(false); }
    });
  }

  imageUrl(b: Book): string {
    return this.booksService.getImageUrl(b.imagen);
  }

  onDelete() {
    const id = this.book()?.id;
    if (!id) return;
    this.deleting.set(true);
    this.booksService.delete(id).subscribe({
      next: () => this.router.navigate(['/burritoadministrador/libros']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al eliminar.');
        this.deleting.set(false);
      }
    });
  }
}
