import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  template: `
    <div class="container-xxl">
      <div class="authentication-wrapper authentication-basic container-p-y">
        <div class="authentication-inner">
          <div class="card">
            <div class="card-body">
              <!-- Logo -->
              <div class="app-brand justify-content-center mb-4">
                <span class="app-brand-text demo fw-bolder fs-4">🫏 Burrito Lector</span>
              </div>

              <h4 class="mb-2">Bienvenido</h4>
              <p class="mb-4">Ingresa con tu cuenta para continuar</p>

              <div *ngIf="error()" class="alert alert-danger" role="alert">
                {{ error() }}
              </div>

              <form [formGroup]="form" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label" for="correo">Correo electrónico</label>
                  <input
                    type="email"
                    class="form-control"
                    id="correo"
                    formControlName="correo"
                    placeholder="tu@correo.com"
                    [class.is-invalid]="form.get('correo')?.invalid && form.get('correo')?.touched"
                  />
                  <div class="invalid-feedback">Ingresa un correo válido</div>
                </div>

                <div class="mb-3">
                  <div class="d-flex justify-content-between">
                    <label class="form-label" for="clave">Contraseña</label>
                  </div>
                  <input
                    type="password"
                    class="form-control"
                    id="clave"
                    formControlName="clave"
                    placeholder="••••••••"
                    [class.is-invalid]="form.get('clave')?.invalid && form.get('clave')?.touched"
                  />
                  <div class="invalid-feedback">Ingresa tu contraseña</div>
                </div>

                <div class="mb-3">
                  <button class="btn btn-primary d-grid w-100" type="submit" [disabled]="loading()">
                    <span *ngIf="loading()" class="spinner-border spinner-border-sm me-2"></span>
                    Ingresar
                  </button>
                </div>
              </form>

              <p class="text-center">
                <span>¿No tienes cuenta? </span>
                <a routerLink="/burritolector/registro">Regístrate</a>
              </p>

              <div class="divider my-3">
                <div class="divider-text">o</div>
              </div>

              <p class="text-center mb-0">
                <a routerLink="/burritoadministrador/login" class="text-muted small">
                  <i class="bx bx-shield-alt-2 me-1"></i>Acceso administrador
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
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
          this.router.navigate(['/burritolector/galeria']);
        }
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Credenciales inválidas');
        this.loading.set(false);
      }
    });
  }
}
