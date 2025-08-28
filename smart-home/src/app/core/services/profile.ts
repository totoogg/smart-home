import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Loading } from './loading';
import { ProfileData } from '../types/types';

@Injectable({
  providedIn: 'root',
})
export class Profile {
  readonly data = computed(this.computeData.bind(this));

  private readonly http = inject(HttpClient);
  private readonly loading = inject(Loading);

  private readonly dataUrl = 'user/profile';

  private readonly privateData = signal<ProfileData | null>(null);

  getProfile(): Observable<ProfileData> {
    this.loading.setIsLoading(true);
    return this.http.get<ProfileData>(this.dataUrl).pipe(
      tap((data: ProfileData) => {
        this.privateData.set(data);
        this.loading.setIsLoading(false);
      }),
    );
  }

  private computeData(): ProfileData | null {
    return this.privateData();
  }
}
