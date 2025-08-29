import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Modal {
  readonly showModal = signal<string>('');

  showAddDashboard(): void {
    this.showModal.set('addDashboard');
  }

  deleteDashboard(): void {
    this.showModal.set('deleteDashboard');
  }

  renameDashboard(): void {
    this.showModal.set('renameDashboard');
  }

  renameTab(): void {
    this.showModal.set('renameTab');
  }

  addCard(): void {
    this.showModal.set('addCard');
  }

  entitiesConfiguration(): void {
    this.showModal.set('entitiesConfiguration');
  }

  addTab(): void {
    this.showModal.set('addTab');
  }

  deleteTab(): void {
    this.showModal.set('deleteTab');
  }

  close(): void {
    this.showModal.set('');
  }
}
