import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RatingsService } from '../../../core/services/ratings.service';
import { StarDisplayComponent } from '../../../shared/components/star-rating/star-rating.component';

@Component({
  selector: 'app-afinidad',
  standalone: true,
  imports: [CommonModule, RouterLink, StarDisplayComponent],
  template: `
    <div class="row mb-3">
      <div class="col-12">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">Inicio /</span> Afinidad
        </h4>
      </div>
    </div>

    <div class="card">
      <div class="card-header d-flex align-items-center">
        <h5 class="mb-0">Afinidad con otros burritos lectores</h5>
        <span class="badge bg-label-info ms-2">Solo usuarios muy afines (≤1 estrella de diferencia)</span>
      </div>
      <div class="card-body">
        @if (affinities().length === 0) {
          <div class="text-center py-5">
            <i class="bx bx-user-check" style="font-size: 4rem; color: #c0c7d0;"></i>
            <p class="mt-3 text-muted">
              Aún no hay afinidades para mostrar.<br>
              <small>Califica libros en la galería para descubrir lectores afines a ti.</small>
            </p>
            <a routerLink="/burritolector/galeria" class="btn btn-primary mt-2">
              <i class="bx bx-book-open me-1"></i>Ir a la Galería
            </a>
          </div>
        } @else {
          <div class="table-responsive">
            <table class="table table-hover">
              <thead class="table-light">
                <tr>
                  <th>Título</th>
                  <th>Lector</th>
                  <th>Su rating</th>
                  <th>Mi rating</th>
                  <th>Diferencia</th>
                </tr>
              </thead>
              <tbody>
                @for (a of affinities(); track $index) {
                  <tr>
                    <td class="fw-semibold">{{ a.titulo }}</td>
                    <td>
                      <div class="d-flex align-items-center gap-2">
                        <div class="avatar avatar-sm">
                          <div class="avatar-initial rounded-circle bg-label-primary">
                            {{ a.lector.charAt(0).toUpperCase() }}
                          </div>
                        </div>
                        {{ a.lector }}
                      </div>
                    </td>
                    <td><app-star-display [value]="a.suRating" /></td>
                    <td><app-star-display [value]="a.miRating" /></td>
                    <td>
                      <span class="badge" [class]="diffBadge(a.diferencia)">
                        {{ a.diferencia === 0 ? '¡Idéntico!' : a.diferencia + ' ★' }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>

    <div class="alert alert-info mt-3">
      <i class="bx bx-info-circle me-2"></i>
      <strong>¿Cómo funciona?</strong> Se usa la similitud del coseno sobre los vectores de calificaciones.
      Solo se muestran lectores con diferencia de ≤1 estrella en libros leídos en común (alta afinidad).
    </div>
  `
})
export class AfinidadComponent {
  affinities = computed(() => this.ratings.getAffinities());

  constructor(private ratings: RatingsService) {}

  diffBadge(diff: number): string {
    if (diff === 0) return 'bg-success';
    if (diff === 1) return 'bg-label-success';
    return 'bg-label-warning';
  }
}
