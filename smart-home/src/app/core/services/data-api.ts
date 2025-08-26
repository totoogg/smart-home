import { Dashboards, Data } from '../types/types';
import { Injectable, inject } from '@angular/core';
import { Observable, retry } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = 'dashboards';
  private readonly retryCount = 2;

  getDashboards(): Observable<Dashboards[]> {
    return this.http
      .get<Dashboards[]>(this.dataUrl)
      .pipe(retry(this.retryCount));
  }

  getTabById(id: string): Observable<Data> {
    return this.http
      .get<Data>(`${this.dataUrl}/${id}`)
      .pipe(retry(this.retryCount));
  }
}
