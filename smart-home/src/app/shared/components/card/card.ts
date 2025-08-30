import {
  Card as CardType,
  Item,
  ToggleCardDevice,
  ToggleDevice,
  ToggleGroupDevice,
} from '../../../core/types/types';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { Device } from '../device/device';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Sensor } from '../sensor/sensor';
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
  readonly edit = input<boolean | undefined>();
  readonly first = input<boolean>(false);
  readonly last = input<boolean>(false);
  readonly index = input<number | undefined>();
  readonly editCard = output<string>();
  readonly moveMinus = output<string>();
  readonly movePlus = output<string>();
  readonly toggleCardDevice = output<ToggleCardDevice>();
  readonly toggleGroupDevice = output<ToggleGroupDevice>();
  readonly delete = output<string>();

  readonly layout = computed(this.computeLayout.bind(this));
  readonly items = computed(this.computeItems.bind(this));
  readonly devices = computed(this.computeDevices.bind(this));
  readonly detected = computed(this.computeDetected.bind(this));

  readonly groupToggle = computed(this.computeGroupToggle.bind(this));

  readonly isSingleDevice = computed(this.computeIsSingleDevice.bind(this));

  toggleDevice(toggle: ToggleDevice): void {
    this.toggleCardDevice.emit({ id: this.card()?.id ?? '', devices: toggle });
  }

  singleDevice(): void {
    const index = 0;

    this.toggleCardDevice.emit({
      id: this.card()?.id ?? '',
      devices: {
        label: this.devices()[index]?.label,
        state: !(this.devices()[index]?.state ?? false),
      },
    });
  }

  updateGroup(toggle: boolean): void {
    this.toggleGroupDevice.emit({ id: this.card()?.id ?? '', toggle });
  }

  moveCardMinus(): void {
    const isFirst = this.first();
    if (!isFirst) {
      const cardId = this.card()?.id;
      this.moveMinus.emit(cardId ?? '0');
    }
  }

  moveCardPlus(): void {
    const isLast = this.last();
    if (!isLast) {
      const cardId = this.card()?.id;
      this.movePlus.emit(cardId ?? '0');
    }
  }

  private computeLayout(): string {
    return this.card()?.layout ?? '';
  }

  private computeItems(): Item[] {
    return this.card()?.items ?? [];
  }

  private computeDevices(): Item[] {
    return this.items().filter((element) => element.type !== 'sensor');
  }

  private computeDetected(): boolean | undefined {
    const index = 0;

    return this.items()[index]?.state;
  }

  private computeGroupToggle(): boolean {
    const column = 2,
      devices = this.devices();

    if (devices.length < column) return false;

    return devices.some((device) => device.state === true);
  }

  private computeIsSingleDevice(): boolean {
    const length = 0;

    return this.layout() === 'singleDevice' && this.devices().length > length;
  }
}
