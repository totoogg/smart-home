import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ProfileData } from '../types/types';
import { Loading } from './loading';

@Injectable({
  providedIn: 'root',
})
export class Profile {
  readonly data$ = computed(this.computeData$.bind(this));

  private readonly http = inject(HttpClient);
  private readonly loading = inject(Loading);

  private readonly dataUrl = 'user/profile';

  private readonly data = signal<ProfileData | null>(null);

  getProfile(): Observable<ProfileData> {
    this.loading.setIsLoading(true);
    return this.http.get<ProfileData>(this.dataUrl).pipe(
      tap((data: ProfileData) => {
        this.data.set(data);
        this.loading.setIsLoading(false);
      }),
    );
  }

  private computeData$(): ProfileData | null {
    return this.data();
  }
}
