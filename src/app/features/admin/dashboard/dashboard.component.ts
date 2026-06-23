import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { RatingsService } from '../../../core/services/ratings.service';
import { DashboardData } from '../../../shared/models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="row mb-4">
      <div class="col-12">
        <h4 class="fw-bold mb-0">
          <span class="text-muted fw-light">Admin /</span> Dashboard
        </h4>
      </div>
    </div>

    @if (loading()) {
      <div class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
    }

    @if (data(); as d) {
      <div class="row g-4 mb-4">
        <!-- Lectores -->
        <div class="col-sm-6 col-md-4">
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="avatar me-3">
                  <span class="avatar-initial rounded bg-label-primary">
                    <i class="bx bx-user bx-sm"></i>
                  </span>
                </div>
                <div>
                  <p class="mb-0 text-muted">Lectores</p>
                  <h3 class="mb-0 fw-bold">{{ d.lectores }}</h3>
                </div>
              </div>
              <div class="progress" style="height: 6px;">
                <div class="progress-bar bg-primary" style="width: 100%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Libros -->
        <div class="col-sm-6 col-md-4">
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="avatar me-3">
                  <span class="avatar-initial rounded bg-label-success">
                    <i class="bx bx-book bx-sm"></i>
                  </span>
                </div>
                <div>
                  <p class="mb-0 text-muted">Libros</p>
                  <h3 class="mb-0 fw-bold">{{ d.libros }}</h3>
                </div>
              </div>
              <div class="progress" style="height: 6px;">
                <div class="progress-bar bg-success" style="width: 100%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Promedio Rating -->
        <div class="col-sm-6 col-md-4">
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="avatar me-3">
                  <span class="avatar-initial rounded bg-label-warning">
                    <i class="bx bx-star bx-sm"></i>
                  </span>
                </div>
                <div>
                  <p class="mb-0 text-muted">Promedio de rating</p>
                  <h3 class="mb-0 fw-bold">{{ avgRating() | number:'1.1-1' }}</h3>
                </div>
              </div>
              <div class="progress" style="height: 6px;">
                <div class="progress-bar bg-warning" [style.width]="(avgRating() / 5 * 100) + '%'"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    }

    <div class="card">
      <div class="card-header">
        <h5 class="card-title mb-0">Resumen del sistema</h5>
      </div>
      <div class="card-body">
        <p class="text-muted">
          Bienvenido al panel de administración de <strong>Burrito Lector</strong>.
          Desde aquí puedes gestionar el catálogo de libros disponible en la plataforma.
        </p>
        <ul class="mb-0">
          <li>Navega a <strong>Libros</strong> para ver, agregar, editar o eliminar libros del catálogo.</li>
          <li>Los lectores pueden ver el catálogo y asignar puntuaciones desde su propia área.</li>
        </ul>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  data = signal<DashboardData | null>(null);
  loading = signal(true);
  avgRating = signal(0);

  constructor(private adminService: AdminService, private ratings: RatingsService) {}

  ngOnInit() {
    this.avgRating.set(this.ratings.getAverageRating());
    this.adminService.getDashboard().subscribe({
      next: (d) => {
        this.data.set({ ...d, promedioRating: this.ratings.getAverageRating() });
        this.loading.set(false);
      },
      error: () => {
        this.data.set({ lectores: 0, libros: 0, promedioRating: 0 });
        this.loading.set(false);
      }
    });
  }
}
