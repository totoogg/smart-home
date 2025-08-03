import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';

export const loginGuard: CanActivateFn = () => {
  const token = inject(Auth).token$();
  const router = inject(Router);

  if (!token) {
    return true;
  }

  return router.createUrlTree(['/dashboard/1/2']);
};
