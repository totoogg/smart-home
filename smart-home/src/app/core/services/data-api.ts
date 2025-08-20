import { Dashboards, Data, ToggleDevice } from '../types/types';
import { Injectable, inject, signal } from '@angular/core';
import { from, lastValueFrom, map, retry, switchMap, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  readonly dataDashboards = signal<Dashboards[]>([]);
  readonly dataTabs = signal<Data | null>(null);

  readonly currentTab = signal<string | null>(null);
  readonly currentTabTitle = signal<string | null>(null);
  readonly currentDashboardId = signal<string | null>(null);
  readonly currentDashboardTitle = signal<string | null>(null);

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly dataUrl = 'dashboards';

  async initializeDashboard(): Promise<void> {
    const dashboards = await this.getDashboards(),
      zero = 0;
    if (dashboards.length > zero) {
      this.currentDashboardTitle.set(dashboards[zero].title);
      await this.getTabById(dashboards[zero].id);
    }

    await this.router.navigate(['/dashboard', null, null]);
  }

  async getTabById(id: string): Promise<Data> {
    const retryCount = 2,
      zero = 0;

    this.currentDashboardId.set(id);

    return lastValueFrom(
      this.http.get<Data>(`${this.dataUrl}/${id}`).pipe(
        retry(retryCount),
        switchMap((data) => {
          this.dataTabs.set(data);
          this.updateTab(data.tabs[zero].id, data.tabs[zero].title);
          return from(
            this.router.navigate(['/dashboard', id, data.tabs[zero].id]),
          ).pipe(map(() => data));
        }),
      ),
    );
  }

  updateTab(tabId: string, title: string): void {
    this.currentTab.set(tabId);
    this.currentTabTitle.set(title);
  }

  updateData(cardId: string, toggle: ToggleDevice): void {
    if (!cardId && typeof toggle.state !== 'boolean') return;

    this.dataTabs.update((current) => {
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

    this.dataTabs.update((current) => {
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

  private async getDashboards(): Promise<Dashboards[]> {
    const retryCount = 2;

    return lastValueFrom(
      this.http.get<Dashboards[]>(this.dataUrl).pipe(
        retry(retryCount),
        tap((data) => {
          this.dataDashboards.set(data);
        }),
      ),
    );
  }
}
