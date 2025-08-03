import { inject } from '@angular/core';
import type { HttpInterceptorFn } from '@angular/common/http';
import { Auth } from '../auth/services/auth';

export const tokenInterceptor: HttpInterceptorFn = (request_, next) => {
  const token = inject(Auth).token$();

  const request = request_.clone({
    setHeaders: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return next(request);
};
