import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Edit {
  readonly editMode = signal<boolean>(false);
  readonly editCard = signal<string>('');

  openEditMode(): void {
    this.editMode.set(true);
  }

  closeEditMode(): void {
    this.editMode.set(false);
  }

  closeEditCard(): void {
    this.editCard.set('');
  }

  openEditCard(id: string): void {
    this.editCard.set(id);
  }
}
