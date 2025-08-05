import type { Data, ToggleDevice } from '../interfaces/types/models/types';
import { Injectable, inject, signal } from '@angular/core';
import { catchError, of, retry, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  readonly data = signal<Data | null>(null);
  readonly currentTab = signal<string | null>(null);

  private readonly http = inject(HttpClient);
  private readonly dataUrl =
    'https://raw.githubusercontent.com/rolling-scopes-school/tasks/master/tasks/angular-smart-home-ui/mock-data.json';

  getAll(): void {
    const retryCount = 2;

    toSignal(
      this.http.get<Data>(this.dataUrl).pipe(
        retry(retryCount),
        tap((data) => {
          this.data.set(data);
        }),
        catchError(() => of({ tabs: [] })),
      ),
    );
  }

  updateTab(tabId: string): void {
    this.currentTab.set(tabId);
  }

  updateData(cardId: string, toggle: ToggleDevice): void {
    if (!cardId && typeof toggle.state !== 'boolean') return;

    this.data.update((current) => {
      const copy = structuredClone(current),
        copyCard = copy?.tabs
          .find((element) => element.id === this.currentTab())
          ?.cards.find((element) => element.id === cardId)
          ?.items.find((element) => element.label === toggle.label);

      if (
        typeof copyCard?.state === 'boolean' &&
        copyCard.state !== toggle.state
      ) {
        copyCard.state = toggle.state;
      }

      return copy;
    });
  }

  updateGroup(cardId: string, toggle: boolean): void {
    if (!cardId) return;

    this.data.update((current) => {
      const copy = structuredClone(current),
        copyCard = copy?.tabs
          .find((element) => element.id === this.currentTab())
          ?.cards.find((element) => element.id === cardId),
        devices =
          copyCard?.items.filter((item) => item.type !== 'sensor') ?? [];

      for (const element of devices) {
        element.state = toggle;
      }

      return copy;
    });
  }
}
