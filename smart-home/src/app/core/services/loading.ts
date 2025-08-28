import { Injectable, computed, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  readonly isLoading = computed(this.computeIsLoading.bind(this));
  private readonly privateIsLoading = signal<boolean>(false);

  setIsLoading(status: boolean): void {
    this.privateIsLoading.set(status);
  }

  private computeIsLoading(): boolean {
    return this.privateIsLoading();
  }
}
