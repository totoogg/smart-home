import { Auth } from '../auth/services/auth';
import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

export const tokenInterceptor: HttpInterceptorFn = (request_, next) => {
  const authToken = inject(Auth).token$(),
    request = request_.clone({
      setHeaders: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
    });
  return next(request);
};
