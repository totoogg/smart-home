import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const loginGuard: CanActivateFn = () => {
  const token = inject(Auth).token$(),
   router = inject(Router);

  if (!token) {
    return true;
  }

  return router.createUrlTree(['/dashboard/1/2']);
};
