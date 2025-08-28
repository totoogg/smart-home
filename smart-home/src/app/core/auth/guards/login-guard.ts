import { type CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const loginGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = inject(Auth).token();

  if (!token) {
    return true;
  }

  return router.createUrlTree(['/dashboard/1/2']);
};
