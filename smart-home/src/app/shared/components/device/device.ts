import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import type { Item, ToggleDevice } from '../../../core/services/types';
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
  readonly id = output<ToggleDevice>();
  readonly toggle = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.toggle.set(this.data()?.state ?? false);
    });
  }

  toggleDevice(toggle: boolean) {
    this.id.emit({
      label: this.data()?.label ?? '',
      state: toggle,
    });
  }
}
