import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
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
  readonly items = computed(() => this.card()?.items ?? []);
  readonly devices = computed(() =>
    this.items().filter((element) => element.type !== 'sensor'),
  );
  readonly detected = computed(() => this.items()[0].state);

  readonly groupToggle = computed(() => {
    const devices = this.devices();
    if (devices.length < 2) return false;

    const allOn = devices.some((device) => device.state);
    const allOff = devices.some((device) => !device.state);

    return allOn ? true : allOff ? false : undefined;
  });

  toggleDevice(toggle: ToggleDevice) {
    this.dataApi.updateData(this.card()?.id ?? '', toggle);
  }

  singleDevice() {
    this.dataApi.updateData(this.card()?.id ?? '', {
      label: this.devices()[0].label,
      state: !this.devices()[0].state,
    });
  }

  updateGroup(toggle: boolean) {
    this.dataApi.updateGroup(this.card()?.id ?? '', toggle);
  }
}
