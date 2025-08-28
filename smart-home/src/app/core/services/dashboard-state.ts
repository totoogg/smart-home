import {
  Card,
  Dashboards,
  Data,
  TabParameters,
  ToggleDevice,
} from '../types/types';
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

  readonly currentTabTitle = signal<string | null>(null);
  readonly currentDashboardId = signal<string | null>(null);
  readonly currentDashboardTitle = signal<string | null>(null);

  readonly editDevices = signal<Card[]>([]);

  private readonly apiService = inject(DataApi);

  //---------------------------------
  async initializeDashboard(): Promise<Dashboards[]> {
    const zero = 0;
    const dashboards = await lastValueFrom(this.apiService.getDashboards());
    this.dataDashboards.set(dashboards);

    if (dashboards.length > zero) {
      this.currentDashboardTitle.set(dashboards[zero].title);
      await this.getTabById(dashboards[zero].id);
    }

    return dashboards;
  }

  //----------------------------------------
  async getDevices(): Promise<Card[]> {
    const devices = await lastValueFrom(this.apiService.getDevices());
    this.editDevices.set(devices);

    return devices;
  }

  //-----------------------------------------
  async getTabById(id: string): Promise<Data> {
    const data = await lastValueFrom(this.apiService.getTabById(id));
    this.dataTabs.set(data);
    const zero = 0;

    this.currentDashboardId.set(id);

    if (data.tabs.length > zero) {
      const { id: tabId, title } = data.tabs[zero];
      this.updateTab({ id: tabId, title });
    }

    return data;
  }

  updateTab(tab: TabParameters): void {
    this.currentTab.set(tab.id);
    this.currentTabTitle.set(tab.title);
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

  getEditCard(id: string): Card | undefined {
    return this.dataTabs()
      ?.tabs.find((element) => element.id === this.currentTab())
      ?.cards.find((element) => element.id === id);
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
