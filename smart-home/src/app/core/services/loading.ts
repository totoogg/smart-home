import { Injectable, computed, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  readonly isLoading$ = computed(this.computeIsLoading$.bind(this));
  private readonly isLoading = signal<boolean>(false);

  setIsLoading(status: boolean): void {
    this.isLoading.set(status);
  }

  private computeIsLoading$(): boolean {
    return this.isLoading();
  }
}
