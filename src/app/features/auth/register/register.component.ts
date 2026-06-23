import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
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

              <h4 class="mb-2">Crear cuenta</h4>
              <p class="mb-4">Únete a la comunidad de lectores</p>

              <div *ngIf="error()" class="alert alert-danger">{{ error() }}</div>
              <div *ngIf="success()" class="alert alert-success">{{ success() }}</div>

              <form [formGroup]="form" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Nombre completo</label>
                  <input type="text" class="form-control" formControlName="nombre" placeholder="Juan Pérez"
                    [class.is-invalid]="form.get('nombre')?.invalid && form.get('nombre')?.touched" />
                  <div class="invalid-feedback">Ingresa tu nombre</div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Correo electrónico</label>
                  <input type="email" class="form-control" formControlName="correo" placeholder="tu@correo.com"
                    [class.is-invalid]="form.get('correo')?.invalid && form.get('correo')?.touched" />
                  <div class="invalid-feedback">Ingresa un correo válido</div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Contraseña</label>
                  <input type="password" class="form-control" formControlName="clave" placeholder="Mínimo 6 caracteres"
                    [class.is-invalid]="form.get('clave')?.invalid && form.get('clave')?.touched" />
                  <div class="invalid-feedback">La contraseña debe tener al menos 6 caracteres</div>
                </div>

                <div class="mb-3">
                  <button class="btn btn-primary d-grid w-100" type="submit" [disabled]="loading()">
                    <span *ngIf="loading()" class="spinner-border spinner-border-sm me-2"></span>
                    Registrarse
                  </button>
                </div>
              </form>

              <p class="text-center">
                <span>¿Ya tienes cuenta? </span>
                <a routerLink="/burritolector/login">Ingresar</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  form = this.fb.group({
    nombre: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required, Validators.minLength(6)]]
  });
  loading = signal(false);
  error = signal('');
  success = signal('');

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');

    const { nombre, correo, clave } = this.form.value;
    this.auth.register(nombre!, correo!, clave!).subscribe({
      next: () => {
        this.success.set('¡Cuenta creada! Inicia sesión para continuar.');
        this.loading.set(false);
        setTimeout(() => this.router.navigate(['/burritolector/login']), 1500);
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al registrar. Intenta de nuevo.');
        this.loading.set(false);
      }
    });
  }
}
