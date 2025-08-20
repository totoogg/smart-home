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

  renameDashboard() {
    this.showModal.set('renameDashboard');
  }

  renameTab() {
    this.showModal.set('renameTab');
  }

  close() {
    this.showModal.set('');
  }
}
