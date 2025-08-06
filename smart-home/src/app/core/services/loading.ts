import { Injectable, computed, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  private readonly isLoading = signal<boolean>(false);
  readonly isLoading$ = computed(() => this.isLoading());

  setIsLoading(status: boolean): void {
    this.isLoading.set(status);
  }
}
