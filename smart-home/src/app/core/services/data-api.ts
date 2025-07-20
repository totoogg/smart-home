import type { HttpErrorResponse } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import type { Card, Data, ToggleDevice } from './types';
import type { Observable } from 'rxjs';
import { catchError, of, retry, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  http = inject(HttpClient);

  private readonly dataUrl =
    'https://raw.githubusercontent.com/rolling-scopes-school/tasks/master/tasks/angular-smart-home-ui/mock-data.json';

  data$ = this.http.get<Data>(this.dataUrl);

  readonly data = signal<Data | null>(null);
  readonly currentTab = signal<string | null>(null);

  getAll(): Observable<Data | string> {
    return this.http.get<Data>(this.dataUrl).pipe(
      retry(2),
      tap((data) => {
        this.data.set(data);
      }),
      catchError((error: HttpErrorResponse) =>
        of(`Bad Promise: ${error.message}`),
      ),
    );
  }

  updateTab(tabId: string) {
    this.currentTab.set(tabId);
  }

  updateData(cardId: string, toggle: ToggleDevice) {
    if (!cardId && typeof toggle.state !== 'boolean') return;

    this.data.update((current) => {
      const copy = structuredClone(current);

      const cards = copy?.tabs.find(
        (element) => element.id === this.currentTab(),
      )?.cards;

      const card = cards?.find((element) => element.id === cardId);

      const action = this.changeToggle(toggle, card);

      return action ? copy : current;
    });
  }

  private changeToggle(toggle: ToggleDevice, card: Card | undefined) {
    const item = card?.items.find((element) => element.label === toggle.label);

    if (
      typeof item?.state === 'boolean' &&
      !this.checkSameValue(item.state, toggle.state)
    ) {
      item.state = toggle.state!;
      return true;
    }
    return false;
  }

  private checkSameValue(value1: boolean, value2: boolean | null) {
    return value1 === value2;
  }

  updateGroup(cardId: string, toggle: boolean) {
    if (!cardId) return;

    this.data.update((current) => {
      const copy = structuredClone(current);

      const cards = copy?.tabs.find(
        (element) => element.id === this.currentTab(),
      )?.cards;

      const card = cards?.find((element) => element.id === cardId);

      this.changeGroup(toggle, card);

      return copy;
    });
  }

  private changeGroup(toggle: boolean, card: Card | undefined) {
    const devices = card?.items.filter((item) => item.type !== 'sensor') ?? [];

    for (const element of devices) {
      element.state = toggle;
    }
  }
}
