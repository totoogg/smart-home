import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Modal {
  showModal = signal<string>('');

  showAddDashboard() {
    this.showModal.set('addDashboard');
  }

  close() {
    this.showModal.set('');
  }
}
