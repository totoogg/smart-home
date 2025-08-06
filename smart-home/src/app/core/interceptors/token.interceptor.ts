import { Auth } from '../auth/services/auth';
import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

export const tokenInterceptor: HttpInterceptorFn = (_request, next) => {
  const authToken = inject(Auth).token$(),
    request = _request.clone({
      setHeaders: {
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
    });
  return next(request);
};
