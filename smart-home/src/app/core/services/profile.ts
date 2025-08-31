import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ProfileData } from '../types/types';
import { Store } from '../state/dashboard-signal-store';

@Injectable({
  providedIn: 'root',
})
export class Profile {
  readonly data = computed(this.computeData.bind(this));

  private readonly http = inject(HttpClient);
  private readonly store = inject(Store);

  private readonly dataUrl = 'user/profile';

  private readonly privateData = signal<ProfileData | null>(null);

  getProfile(): Observable<ProfileData> {
    this.store.setIsLoading(true);
    return this.http.get<ProfileData>(this.dataUrl).pipe(
      tap((data: ProfileData) => {
        this.privateData.set(data);

        this.store.setIsLoading(false);
      }),
    );
  }

  private computeData(): ProfileData | null {
    return this.privateData();
  }
}
