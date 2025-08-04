import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Loading } from './loading';
import type { ProfileData } from './types';
import type { Observable } from 'rxjs';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Profile {
  private readonly http = inject(HttpClient);
  private readonly loading = inject(Loading);

  private readonly dataUrl = 'user/profile';

  private readonly data = signal<ProfileData | null>(null);
  readonly data$ = computed(() => this.data());

  getProfile(): Observable<ProfileData> {
    this.loading.setIsLoading(true);
    return this.http.get<ProfileData>(this.dataUrl).pipe(
      tap((data: ProfileData) => {
        this.data.set(data);
        this.loading.setIsLoading(false);
      }),
    );
  }
}
