import type { AuthResponse, AuthTypes } from '../../types/auth-types';
import { Injectable, computed, inject, signal } from '@angular/core';
import {
  type Observable,
  from,
  lastValueFrom,
  map,
  switchMap,
  tap,
} from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Loading } from '../../services/loading';
import { Profile } from '../../services/profile';
import { Router } from '@angular/router';
import { TokenStorage } from './local-storage';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  readonly token = computed(this.computeToken.bind(this));
  readonly error = computed(this.computeError.bind(this));

  private readonly http = inject(HttpClient);
  private readonly local = inject(TokenStorage);
  private readonly router = inject(Router);
  private readonly loading = inject(Loading);
  private readonly profile = inject(Profile);

  private readonly dataUrl = 'user/login';

  private readonly privateToken = signal<AuthResponse | null>(null);

  private readonly privateError = signal<number | null>(null);

  setErrorStatus(status: number | null): void {
    this.privateError.set(status);
  }

  login(loginData: AuthTypes): Observable<AuthResponse> {
    this.loading.setIsLoading(true);
    return this.http.post<AuthResponse>(this.dataUrl, loginData).pipe(
      tap((data: AuthResponse) => {
        this.setErrorStatus(null);
        this.privateToken.set(data);
        this.local.saveToken(data);
      }),
      switchMap((data) =>
        from(this.router.navigate(['/dashboard', '1', '1'])).pipe(
          map(() => data),
        ),
      ),
      tap(() => {
        this.loading.setIsLoading(false);
      }),
      switchMap((data) => this.profile.getProfile().pipe(map(() => data))),
    );
  }

  async logOut(): Promise<void> {
    this.local.destroyToken();
    this.privateToken.set(null);
    await this.router.navigate(['/login']);
    this.loading.setIsLoading(false);
  }

  async initialization(): Promise<void> {
    const token = this.local.getToken();
    this.loading.setIsLoading(true);

    if (token) {
      this.privateToken.set(token);
      await this.router.navigate(['/dashboard', '1', '1']);
      await lastValueFrom(this.profile.getProfile());
    }

    this.loading.setIsLoading(false);
  }

  private computeToken(): string {
    return this.privateToken()?.token ?? '';
  }

  private computeError(): number | null {
    return this.privateError();
  }
}
