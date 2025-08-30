import { Dashboards, Data, ItemDevice } from '../types/types';
import { Injectable, inject } from '@angular/core';
import { Observable, retry } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  private readonly http = inject(HttpClient);

  private readonly retryCount = 2;

  private readonly dataUrl = 'dashboards';

  getDashboards(): Observable<Dashboards[]> {
    return this.http
      .get<Dashboards[]>(this.dataUrl)
      .pipe(retry(this.retryCount));
  }

  getDevices(): Observable<ItemDevice[]> {
    return this.http.get<ItemDevice[]>(`devices`).pipe(retry(this.retryCount));
  }

  createDashboard(dashboard: Omit<Dashboards, 'tabs'>): Observable<Dashboards> {
    return this.http.post<Dashboards>(this.dataUrl, dashboard);
  }

  getTabById(id: string): Observable<Data> {
    return this.http
      .get<Data>(`${this.dataUrl}/${id}`)
      .pipe(retry(this.retryCount));
  }

  deleteDashboard(id: string): Observable<unknown> {
    return this.http.delete<unknown>(`${this.dataUrl}/${id}`);
  }

  saveDashboard(dashboard: string, data: Data | null): Observable<Data> {
    return this.http.put<Data>(`${this.dataUrl}/${dashboard}`, data);
  }

  /*   ToggleDevice(deviceId: string, newState: boolean): Observable<DeviceItem> {
    return this.http.patch<DeviceItem>(`${this.apiUrl}/devices/${deviceId}`, {
      state: newState,
    });
  } */
}
