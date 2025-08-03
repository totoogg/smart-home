import type { HttpErrorResponse } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, of, tap, type Observable } from 'rxjs';
import type { AuthResponse, AuthTypes } from './auth-types';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  http = inject(HttpClient);

  private readonly dataUrl = 'http://localhost:3004/api/user/login';

  private readonly token = signal<AuthResponse | null>(null);
  readonly token$ = computed(() => this.token);
  readonly error = signal<number | null>(null);

  login(loginData: AuthTypes): Observable<HttpErrorResponse | AuthResponse> {
    return this.http
      .post<HttpErrorResponse | AuthResponse>(this.dataUrl, loginData)
      .pipe(
        tap((data) => {
          console.log(data);
        }),
        catchError((error: HttpErrorResponse) => {
          this.error.set(error.status);
          return of(error);
        }),
      );
  }
}
