/* eslint-disable @typescript-eslint/class-methods-use-this */
import type { AuthResponse } from '../../interfaces/types/models/auth-types';
import { Injectable } from '@angular/core';
import { USER_TOKEN } from '../../../shared/consts/local-storage';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {
  getToken(): AuthResponse | null {
    try {
      const data = localStorage.getItem(USER_TOKEN) ?? '';
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return data ? JSON.parse(data) : null;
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
