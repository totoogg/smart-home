import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Modal {
  readonly showModal = signal<string>('');

  showAddDashboard() {
    this.showModal.set('addDashboard');
  }

  deleteDashboard() {
    this.showModal.set('deleteDashboard');
  }

  close() {
    this.showModal.set('');
  }
}
