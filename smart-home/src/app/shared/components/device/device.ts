import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  computed,
  input,
  output,
} from '@angular/core';
import type {
  Item,
  ToggleDevice,
} from '../../../core/interfaces/types/models/types';
import { HighlightingCard } from '../../directives/highlighting-card';
import { MatIcon } from '@angular/material/icon';
import { Toggle } from '../toggle/toggle';

@Component({
  selector: 'app-device',
  imports: [MatIcon, Toggle, HighlightingCard],
  templateUrl: './device.html',
  styleUrl: './device.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Device {
  readonly layout = input<string>();
  readonly data = input<Item>();
  readonly id = output<ToggleDevice>();
  readonly state = computed(this.computeState.bind(this));

  @HostBinding('class')
  get hostClass(): string {
    return `${this.layout()}Device`;
  }

  toggleDevice(toggle: boolean): void {
    this.id.emit({
      label: this.data()?.label ?? '',
      state: toggle,
    });
  }

  private computeState(): boolean {
    return this.data()?.state ?? false;
  }
}
