import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Edit {
  readonly editMode = signal<boolean>(false);
  readonly editCard = signal<string>('');

  openEditMode() {
    this.editMode.set(true);
  }

  closeEditMode() {
    this.editMode.set(false);
  }

  closeEditCard() {
    this.editCard.set('');
  }

  openEditCard(id: string) {
    this.editCard.set(id);
  }
}
