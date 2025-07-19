import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import type { Card as CardType } from '../../../core/services/types';
import { Device } from '../device/device';
import { Sensor } from '../sensor/sensor';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Toggle } from '../toggle/toggle';

@Component({
  selector: 'app-card',
  imports: [Device, Sensor, MatIconModule, MatSlideToggleModule, Toggle],
  templateUrl: './card.html',
  styleUrl: './card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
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

  toggleGroup(element: boolean) {
    console.log(element);
  }

  toggleElement(element: string) {
    console.log(element);
  }
}
