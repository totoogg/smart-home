import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';
import { Loading } from '../../services/loading';

export const authGuard: CanActivateFn = () => {
  const token = inject(Auth).token$();
  const router = inject(Router);
  const loading = inject(Loading);

  if (token) {
    return true;
  }

  loading.setIsLoading(true);

  return router.createUrlTree(['/login']);
};
