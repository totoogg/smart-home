import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { Loading } from '../../services/loading';

export const authGuard: CanActivateFn = () => {
  const token = inject(Auth).token$(),
   router = inject(Router),
   loading = inject(Loading);

  if (token) {
    return true;
  }

  loading.setIsLoading(true);

  return router.createUrlTree(['/login']);
};
