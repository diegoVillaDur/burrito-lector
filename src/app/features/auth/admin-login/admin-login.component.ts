import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  template: `
    <div class="container-xxl">
      <div class="authentication-wrapper authentication-basic container-p-y">
        <div class="authentication-inner">
          <div class="card">
            <div class="card-body">
              <div class="app-brand justify-content-center mb-4">
                <span class="app-brand-text demo fw-bolder fs-4">🫏 Burrito Lector</span>
              </div>
              <div class="text-center mb-3">
                <span class="badge bg-label-danger fs-6">
                  <i class="bx bx-shield-alt-2 me-1"></i>Panel Administrador
                </span>
              </div>

              <h4 class="mb-2">Acceso administrador</h4>
              <p class="mb-4">Solo para personal autorizado</p>

              <div *ngIf="error()" class="alert alert-danger">{{ error() }}</div>

              <form [formGroup]="form" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Correo</label>
                  <input type="email" class="form-control" formControlName="correo" placeholder="admin@correo.com"
                    [class.is-invalid]="form.get('correo')?.invalid && form.get('correo')?.touched" />
                  <div class="invalid-feedback">Ingresa el correo</div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Contraseña</label>
                  <input type="password" class="form-control" formControlName="clave"
                    [class.is-invalid]="form.get('clave')?.invalid && form.get('clave')?.touched" />
                  <div class="invalid-feedback">Ingresa la contraseña</div>
                </div>

                <div class="mb-3">
                  <button class="btn btn-danger d-grid w-100" type="submit" [disabled]="loading()">
                    <span *ngIf="loading()" class="spinner-border spinner-border-sm me-2"></span>
                    Ingresar
                  </button>
                </div>
              </form>

              <p class="text-center mb-0">
                <a routerLink="/burritolector/login" class="text-muted small">
                  <i class="bx bx-arrow-back me-1"></i>Volver al login de lectores
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminLoginComponent {
  form = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    clave: ['', Validators.required]
  });
  loading = signal(false);
  error = signal('');

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');

    const { correo, clave } = this.form.value;
    this.auth.login(correo!, clave!).subscribe({
      next: (res) => {
        if (res.user.rol === 'admin') {
          this.router.navigate(['/burritoadministrador/dash']);
        } else {
          this.error.set('No tienes permisos de administrador.');
          this.auth.logout();
          this.loading.set(false);
        }
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Credenciales inválidas');
        this.loading.set(false);
      }
    });
  }
}
