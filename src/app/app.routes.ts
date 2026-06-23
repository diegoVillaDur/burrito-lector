import { Routes } from '@angular/router';
import { authGuard, adminGuard, lectorGuard, publicGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/burritolector/login', pathMatch: 'full' },

  // Lector auth
  {
    path: 'burritolector/login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [publicGuard]
  },
  {
    path: 'burritolector/registro',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
    canActivate: [publicGuard]
  },

  // Lector area
  {
    path: 'burritolector',
    loadComponent: () => import('./features/lector/lector-shell/lector-shell.component').then(m => m.LectorShellComponent),
    canActivate: [lectorGuard],
    children: [
      { path: '', redirectTo: 'galeria', pathMatch: 'full' },
      {
        path: 'galeria',
        loadComponent: () => import('./features/lector/galeria/galeria.component').then(m => m.GaleriaComponent)
      },
      {
        path: 'galeria/:id',
        loadComponent: () => import('./features/lector/galeria-detalle/galeria-detalle.component').then(m => m.GaleriaDetalleComponent)
      },
      {
        path: 'afinidad',
        loadComponent: () => import('./features/lector/afinidad/afinidad.component').then(m => m.AfinidadComponent)
      }
    ]
  },

  // Admin auth
  {
    path: 'burritoadministrador/login',
    loadComponent: () => import('./features/auth/admin-login/admin-login.component').then(m => m.AdminLoginComponent),
    canActivate: [publicGuard]
  },

  // Admin area
  {
    path: 'burritoadministrador',
    loadComponent: () => import('./features/admin/admin-shell/admin-shell.component').then(m => m.AdminShellComponent),
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dash', pathMatch: 'full' },
      {
        path: 'dash',
        loadComponent: () => import('./features/admin/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'libros',
        loadComponent: () => import('./features/admin/libros/libros.component').then(m => m.LibrosComponent)
      },
      {
        path: 'libros/agregar',
        loadComponent: () => import('./features/admin/libros-form/libros-form.component').then(m => m.LibrosFormComponent)
      },
      {
        path: 'libros/editar/:id',
        loadComponent: () => import('./features/admin/libros-form/libros-form.component').then(m => m.LibrosFormComponent)
      },
      {
        path: 'libros/eliminar/:id',
        loadComponent: () => import('./features/admin/libros-eliminar/libros-eliminar.component').then(m => m.LibrosEliminarComponent)
      }
    ]
  },

  { path: '**', redirectTo: '/burritolector/login' }
];
