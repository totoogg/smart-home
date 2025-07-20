import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import type { Item, ToggleDevice } from '../../../core/services/types';
import { MatIcon } from '@angular/material/icon';
import { Toggle } from '../toggle/toggle';
import { HighlightingCard } from '../../directives/highlighting-card';

@Component({
  selector: 'app-device',
  imports: [MatIcon, Toggle, HighlightingCard],
  standalone: true,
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
  readonly state = computed(() => this.data()?.state ?? false);

  toggleDevice(toggle: boolean) {
    this.id.emit({
      label: this.data()?.label ?? '',
      state: toggle,
    });
  }
}
