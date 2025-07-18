import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Data } from './data-api.model';

@Injectable({
  providedIn: 'root',
})
export class DataApi {
  http = inject(HttpClient);

  private readonly dataUrl =
    'https://raw.githubusercontent.com/rolling-scopes-school/tasks/master/tasks/angular-smart-home-ui/mock-data.json';

  data$ = this.http.get<Data>(this.dataUrl);
}
