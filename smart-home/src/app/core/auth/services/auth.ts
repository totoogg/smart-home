import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { tap, type Observable } from 'rxjs';
import type { AuthResponse, AuthTypes } from './auth-types';
import { LocalStorage } from './local-storage';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly local = inject(LocalStorage);
  private readonly router = inject(Router);

  private readonly dataUrl = 'user/login';

  private readonly token = signal<AuthResponse | null>(null);
  readonly token$ = computed(() => this.token()?.token);

  private readonly error = signal<number | null>(null);
  readonly error$ = computed(() => this.error());

  setErrorStatus(status: number | null): void {
    this.error.set(status);
  }

  login(loginData: AuthTypes): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.dataUrl, loginData).pipe(
      tap((data: AuthResponse) => {
        this.setErrorStatus(null);
        this.token.set(data);
        this.local.saveToken(data);
        void this.router.navigate(['/dashboard', '1', '1']);
      }),
    );
  }

  logOut() {
    this.local.destroyToken();
    void this.router.navigate(['/login']);
  }

  async initialization(): Promise<void> {
    const token = this.local.getToken();

    if (token) {
      this.token.set(token);
      try {
        await this.router.navigate(['/dashboard', '1', '1']);
      } catch (error) {
        console.error('Navigation error:', error);
      }
    }
  }
}
