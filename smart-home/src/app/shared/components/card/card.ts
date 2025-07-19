import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import type {
  Card as CardType,
  ToggleDevice,
} from '../../../core/services/types';
import { Device } from '../device/device';
import { Sensor } from '../sensor/sensor';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Toggle } from '../toggle/toggle';
import { DataApi } from '../../../core/services/data-api';

@Component({
  selector: 'app-card',
  imports: [Device, Sensor, MatIconModule, MatSlideToggleModule, Toggle],
  templateUrl: './card.html',
  styleUrl: './card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  dataApi = inject(DataApi);

  readonly card = input<CardType | undefined>();
  readonly layout = computed(() => this.card()?.layout);
  readonly group = computed(() => (this.card()?.items.length ?? 0) > 0);
  readonly items = computed(() => this.card()?.items ?? []);
  readonly groupToggle = signal<boolean>(false);
  readonly devices = computed(() =>
    this.items().filter((element) => element.type !== 'sensor'),
  );
  readonly detected = computed(
    () =>
      this.items()[0].value?.unit === 'detected' &&
      this.items()[0].value?.amount,
  );

  constructor() {
    effect(() => {
      if (
        this.devices().length >= 2 &&
        this.devices().some((element) => element.state)
      ) {
        this.groupToggle.set(true);
      }
    });
  }

  toggleGroup(toggle: boolean) {
    console.log('toggle', toggle);
  }

  toggleDevice(toggle: ToggleDevice) {
    this.dataApi.updateData(this.card()?.id ?? '', toggle);
  }
}
