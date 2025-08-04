import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import type { Card, Dashboards, Data, ToggleDevice } from './types';
import { lastValueFrom, retry, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  http = inject(HttpClient);
  router = inject(Router);

  private readonly dataUrl = 'dashboards';

  readonly dataDashboards = signal<Dashboards[]>([]);
  readonly dataTabs = signal<Data | null>(null);

  readonly currentTab = signal<string | null>(null);

  async initializeDashboard() {
    const dashboards = await this.getDashboards();

    if (dashboards.length > 0) {
      await this.getTabById(dashboards[0].id);
    } else {
      void this.router.navigate(['/dashboard', null, null]);
    }
  }

  private async getDashboards(): Promise<Dashboards[]> {
    return lastValueFrom(
      this.http.get<Dashboards[]>(this.dataUrl).pipe(
        retry(2),
        tap((data) => {
          this.dataDashboards.set(data);
        }),
      ),
    );
  }

  async getTabById(id: string): Promise<Data> {
    return lastValueFrom(
      this.http.get<Data>(`${this.dataUrl}/${id}`).pipe(
        retry(2),
        tap((data) => {
          this.dataTabs.set(data);
          this.updateTab(data.tabs[0].id);
          void this.router.navigate(['/dashboard', id, data.tabs[0].id]);
        }),
      ),
    );
  }

  updateTab(tabId: string) {
    this.currentTab.set(tabId);
  }

  updateData(cardId: string, toggle: ToggleDevice) {
    if (!cardId && typeof toggle.state !== 'boolean') return;

    this.dataTabs.update((current) => {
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

    this.dataTabs.update((current) => {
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
