import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Edit {
  readonly editMode = signal<boolean>(false);

  openEditMode() {
    this.editMode.set(true);
  }

  closeEditMode() {
    this.editMode.set(false);
  }
}
