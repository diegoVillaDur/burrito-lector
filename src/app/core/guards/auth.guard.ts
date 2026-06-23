import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;
  router.navigate(['/burritolector/login']);
  return false;
};

export const lectorGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn() && !auth.isAdmin()) return true;
  if (auth.isAdmin()) router.navigate(['/burritoadministrador/dash']);
  else router.navigate(['/burritolector/login']);
  return false;
};

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn() && auth.isAdmin()) return true;
  if (auth.isLoggedIn()) router.navigate(['/burritolector/galeria']);
  else router.navigate(['/burritoadministrador/login']);
  return false;
};

export const publicGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const url = route.routeConfig?.path ?? '';

  if (!auth.isLoggedIn()) return true;
  if (url.includes('administrador')) {
    router.navigate(['/burritoadministrador/dash']);
  } else {
    router.navigate(['/burritolector/galeria']);
  }
  return false;
};
