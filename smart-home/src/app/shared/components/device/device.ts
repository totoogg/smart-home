import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  signal,
} from '@angular/core';
import type { Item } from '../../../core/services/types';
import { MatIconModule } from '@angular/material/icon';
import { Toggle } from '../toggle/toggle';

@Component({
  selector: 'app-device',
  imports: [MatIconModule, Toggle],
  templateUrl: './device.html',
  styleUrl: './device.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'layout() + "Device"',
  },
})
export class Device {
  readonly layout = input<string>();
  readonly data = input<Item>();
  readonly toggle = signal<boolean>(false);

  constructor() {
    effect(() => {
      console.log(this.data());
    });
    effect(() => {
      this.toggle.set(this.data()?.state ?? false);
    });
  }
}
