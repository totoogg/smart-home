import type {
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { Auth } from '../auth/services/auth';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(Auth);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        void authService.logOut();
      }

      authService.setErrorStatus(error.status);

      return throwError(() => error.status);
    }),
  );
};
