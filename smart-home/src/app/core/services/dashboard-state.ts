import { Dashboards, Data, ToggleDevice } from '../types/types';
import { Injectable, inject, signal } from '@angular/core';
import { DataApi } from './data-api';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardState {
  readonly dataDashboards = signal<Dashboards[]>([]);
  readonly dataTabs = signal<Data | null>(null);
  readonly currentTab = signal<string | null>(null);

  private readonly apiService = inject(DataApi);

  async initializeDashboard(): Promise<Dashboards[]> {
    const zero = 0;
    const dashboards = await lastValueFrom(this.apiService.getDashboards());
    this.dataDashboards.set(dashboards);

    if (dashboards.length > zero) {
      await this.getTabById(dashboards[zero].id);
    }

    return dashboards;
  }

  async getTabById(id: string): Promise<Data> {
    const data = await lastValueFrom(this.apiService.getTabById(id));
    this.dataTabs.set(data);
    const zero = 0;

    if (data.tabs.length > zero) {
      this.updateTab(data.tabs[zero].id);
    }

    return data;
  }

  updateTab(tabId: string): void {
    this.currentTab.set(tabId);
  }

  updateData(cardId: string, toggle: ToggleDevice): void {
    if (!cardId && typeof toggle.state !== 'boolean') return;

    this.dataTabs.update((current) => {
      if (!current) return current;

      const copy = structuredClone(current);
      const copyCard = copy.tabs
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

    this.dataTabs.update((current) => {
      if (!current) return current;

      const copy = structuredClone(current);
      const copyCard = copy.tabs
        .find((element) => element.id === this.currentTab())
        ?.cards.find((element) => element.id === cardId);
      const devices =
        copyCard?.items.filter((item) => item.type !== 'sensor') ?? [];

      for (const element of devices) {
        element.state = toggle;
      }

      return copy;
    });
  }
}
