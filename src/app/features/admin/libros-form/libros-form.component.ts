import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../../core/services/books.service';
import { Book } from '../../../shared/models/models';

@Component({
  selector: 'app-libros-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  template: `
    <div class="row mb-4">
      <div class="col-12">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">
            <a routerLink="/burritoadministrador/libros" class="text-muted">Libros</a> /
          </span>
          {{ isEdit() ? 'Editar' : 'Agregar' }}
        </h4>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-4"><div class="spinner-border text-primary"></div></div>
    }

    <div class="card" [class.d-none]="loading()">
      <div class="card-header">
        <h5 class="mb-0">{{ isEdit() ? 'Editar libro' : 'Nuevo libro' }}</h5>
      </div>
      <div class="card-body">
        @if (error()) {
          <div class="alert alert-danger">{{ error() }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Título <span class="text-danger">*</span></label>
              <input type="text" class="form-control" formControlName="titulo"
                [class.is-invalid]="f['titulo'].invalid && f['titulo'].touched" />
              <div class="invalid-feedback">Campo obligatorio</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Autores <span class="text-danger">*</span></label>
              <input type="text" class="form-control" formControlName="autores"
                placeholder="Autor 1, Autor 2"
                [class.is-invalid]="f['autores'].invalid && f['autores'].touched" />
              <div class="invalid-feedback">Campo obligatorio</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Editorial <span class="text-danger">*</span></label>
              <input type="text" class="form-control" formControlName="editorial"
                [class.is-invalid]="f['editorial'].invalid && f['editorial'].touched" />
              <div class="invalid-feedback">Campo obligatorio</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Género <span class="text-danger">*</span></label>
              <input type="text" class="form-control" formControlName="genero"
                placeholder="Ficción, Drama, Ciencia Ficción"
                [class.is-invalid]="f['genero'].invalid && f['genero'].touched" />
              <div class="invalid-feedback">Campo obligatorio</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Sinopsis <span class="text-danger">*</span></label>
              <textarea class="form-control" formControlName="sinopsis" rows="5"
                [class.is-invalid]="f['sinopsis'].invalid && f['sinopsis'].touched"></textarea>
              <div class="invalid-feedback">Campo obligatorio</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Imagen de portada</label>
              <div class="mb-2">
                @if (previewUrl()) {
                  <img [src]="previewUrl()!" alt="preview" class="img-thumbnail" style="max-height: 200px;" />
                } @else if (currentBook()?.imagen) {
                  <img [src]="imageUrl(currentBook()!)" alt="portada actual" class="img-thumbnail" style="max-height: 200px;" />
                } @else {
                  <div class="text-center py-4 border rounded text-muted" style="background:#f8f9fa;">
                    <i class="bx bx-image" style="font-size: 3rem;"></i>
                    <p class="mb-0 small">Sin imagen</p>
                  </div>
                }
              </div>
              <div class="input-group">
                <input type="file" class="form-control" accept="image/*" (change)="onFileChange($event)" #fileInput />
              </div>
              <small class="text-muted">Formatos: JPG, PNG, WebP. Max 5MB.</small>
            </div>
          </div>

          <hr class="my-4" />

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" [disabled]="saving()">
              <span *ngIf="saving()" class="spinner-border spinner-border-sm me-1"></span>
              <i *ngIf="!saving()" class="bx bx-save me-1"></i>
              {{ isEdit() ? 'Guardar cambios' : 'Agregar libro' }}
            </button>
            <a routerLink="/burritoadministrador/libros" class="btn btn-secondary">
              Cancelar
            </a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LibrosFormComponent implements OnInit {
  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(1)]],
    autores: ['', Validators.required],
    editorial: ['', Validators.required],
    genero: ['', Validators.required],
    sinopsis: ['', [Validators.required, Validators.minLength(1)]]
  });

  isEdit = signal(false);
  loading = signal(false);
  saving = signal(false);
  error = signal('');
  previewUrl = signal<string | null>(null);
  currentBook = signal<Book | null>(null);
  selectedFile: File | null = null;

  get f() { return this.form.controls; }

  constructor(
    private fb: FormBuilder,
    private booksService: BooksService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.loading.set(true);
      this.booksService.getOne(Number(id)).subscribe({
        next: (book) => {
          this.currentBook.set(book);
          this.form.patchValue({
            titulo: book.titulo,
            autores: book.autores,
            editorial: book.editorial,
            genero: book.genero,
            sinopsis: book.sinopsis
          });
          this.loading.set(false);
        },
        error: () => { this.error.set('No se encontró el libro.'); this.loading.set(false); }
      });
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => this.previewUrl.set(e.target?.result as string);
      reader.readAsDataURL(this.selectedFile);
    }
  }

  imageUrl(book: Book): string {
    return this.booksService.getImageUrl(book.imagen);
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving.set(true);
    this.error.set('');

    const formData = new FormData();
    const v = this.form.value;
    formData.append('titulo', v.titulo!);
    formData.append('autores', v.autores!);
    formData.append('editorial', v.editorial!);
    formData.append('genero', v.genero!);
    formData.append('sinopsis', v.sinopsis!);
    if (this.selectedFile) {
      formData.append('imagen', this.selectedFile);
    }

    const op = this.isEdit()
      ? this.booksService.update(Number(this.currentBook()!.id), formData)
      : this.booksService.create(formData);

    op.subscribe({
      next: () => this.router.navigate(['/burritoadministrador/libros']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar. Intenta de nuevo.');
        this.saving.set(false);
      }
    });
  }
}
