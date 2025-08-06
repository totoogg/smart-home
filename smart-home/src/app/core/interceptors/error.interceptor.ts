import type {
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { Observable, from, throwError } from 'rxjs';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { Auth } from '../auth/services/auth';
import { inject } from '@angular/core';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(Auth),
    errorCode = 401;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const handleError$ = new Observable((observer) => {
        if (error.status === errorCode) {
          from(authService.logOut()).subscribe({
            complete: () => {
              observer.next('');
            },
          });
        } else {
          observer.next('');
        }
      });

      return handleError$.pipe(
        tap(() => {
          authService.setErrorStatus(error.status);
        }),
        switchMap(() => throwError(() => error.status)),
      );
    }),
  );
};
