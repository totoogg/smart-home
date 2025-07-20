import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-toggle',
  imports: [],
  templateUrl: './toggle.html',
  styleUrl: './toggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toggle {
  readonly value = input<boolean>();
  readonly valueChange = output<boolean>();

  update(newValue: Event) {
    this.valueChange.emit((newValue.target as HTMLInputElement).checked);
  }
}
