import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { lastValueFrom, tap, type Observable } from 'rxjs';
import type { AuthResponse, AuthTypes } from './auth-types';
import { LocalStorage } from './local-storage';
import { Router } from '@angular/router';
import { Loading } from '../../services/loading';
import { Profile } from '../../services/profile';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly local = inject(LocalStorage);
  private readonly router = inject(Router);
  private readonly loading = inject(Loading);
  private readonly profile = inject(Profile);

  private readonly dataUrl = 'user/login';

  private readonly token = signal<AuthResponse | null>(null);
  readonly token$ = computed(() => this.token()?.token);

  private readonly error = signal<number | null>(null);
  readonly error$ = computed(() => this.error());

  setErrorStatus(status: number | null): void {
    this.error.set(status);
  }

  login(loginData: AuthTypes): Observable<AuthResponse> {
    this.loading.setIsLoading(true);
    return this.http.post<AuthResponse>(this.dataUrl, loginData).pipe(
      tap((data: AuthResponse) => {
        this.setErrorStatus(null);
        this.token.set(data);
        this.local.saveToken(data);
        void this.router.navigate(['/dashboard', '1', '1']);
        this.loading.setIsLoading(false);
        void lastValueFrom(this.profile.getProfile());
      }),
    );
  }

  async logOut() {
    this.local.destroyToken();
    this.token.set(null);
    await this.router.navigate(['/login']);
    this.loading.setIsLoading(false);
  }

  async initialization(): Promise<void> {
    const token = this.local.getToken();

    if (token) {
      this.token.set(token);
      try {
        await this.router.navigate(['/dashboard', '1', '1']);
        await lastValueFrom(this.profile.getProfile());
      } catch (error) {
        console.error('Navigation error:', error);
      }
    }
  }
}
