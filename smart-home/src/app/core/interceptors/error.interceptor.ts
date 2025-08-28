import type {
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { catchError, switchMap } from 'rxjs/operators';
import { from, throwError } from 'rxjs';
import { Auth } from '../auth/services/auth';
import { inject } from '@angular/core';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(Auth);
  const UNAUTHORIZED = 401;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === UNAUTHORIZED) {
        return from(authService.logOut()).pipe(
          switchMap(() => {
            authService.setErrorStatus(error.status);
            return throwError(() => error.status);
          }),
        );
      }
      authService.setErrorStatus(error.status);
      return throwError(() => error.status);
    }),
  );
};
