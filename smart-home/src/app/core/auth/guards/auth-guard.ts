import { type CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { Loading } from '../../services/loading';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const loading = inject(Loading),
    router = inject(Router),
    token = inject(Auth);

  if (token.token$() !== '') {
    return true;
  }

  loading.setIsLoading(true);

  return router.createUrlTree(['/login']);
};
