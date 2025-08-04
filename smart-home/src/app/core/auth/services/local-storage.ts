import { Injectable } from '@angular/core';
import { USER_TOKEN } from '../../../shared/consts/local-storage';
import type { AuthResponse } from './auth-types';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {
  getToken() {
    try {
      const data = localStorage.getItem(USER_TOKEN);
      return data ? { token: JSON.parse(data).token } : null;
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
}
