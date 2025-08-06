import type { AuthResponse } from '../../interfaces/types/models/auth-types';
import { Injectable } from '@angular/core';
import { USER_TOKEN } from '../../../shared/consts/local-storage';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {
  getToken(): AuthResponse | null {
    try {
      const data = localStorage.getItem(USER_TOKEN) ?? '',
        parsed: unknown = JSON.parse(data);

      return this.isAuthResponse(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  saveToken(token: AuthResponse): void {
    localStorage.setItem(USER_TOKEN, JSON.stringify(token));
  }

  destroyToken(): void {
    localStorage.removeItem(USER_TOKEN);
  }

  private isAuthResponse(data: unknown): data is AuthResponse {
    return (
      data !== null &&
      typeof data === 'object' &&
      'token' in data &&
      typeof (data as { token: unknown }).token === 'string'
    );
  }
}
