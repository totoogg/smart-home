import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const token = inject(Auth).token$();
  const router = inject(Router);

  if (token) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
