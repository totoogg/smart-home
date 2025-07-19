import { ChangeDetectionStrategy, Component, model } from '@angular/core';

@Component({
  selector: 'app-toggle',
  imports: [],
  templateUrl: './toggle.html',
  styleUrl: './toggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toggle {
  readonly value = model<boolean>(false);

  update(newValue: Event) {
    this.value.set((newValue.target as HTMLInputElement).checked);
  }
}
