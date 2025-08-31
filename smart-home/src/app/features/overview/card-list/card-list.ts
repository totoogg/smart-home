import {
  Card as CardType,
  Tab,
  ToggleCardDevice,
  ToggleGroupDevice,
} from '../../../core/types/types';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { Card } from '../../../shared/components/card/card';
import { Edit } from '../../../core/services/edit';
import { MatIconModule } from '@angular/material/icon';
import { Modal } from '../../../core/services/modal';
import { Store } from '../../../core/state/dashboard-signal-store';

@Component({
  selector: 'app-card-list',
  imports: [Card, MatIconModule],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  store = inject(Store);
  edit = inject(Edit);
  modal = inject(Modal);

  readonly tabs = input<Tab[] | undefined>([]);
  readonly currentTub = input<string | undefined>('');

  readonly currentCards = computed(this.computeCurrentCards.bind(this));

  toggleCardDevice(toggle: ToggleCardDevice): void {
    this.store.toggleDevices(toggle.devices.id, toggle.devices.state ?? false);
    this.store.toggleDeviceServer({
      id: toggle.devices.id,
      state: toggle.devices.state ?? false,
    });
  }

  toggleGroupDevice(toggle: ToggleGroupDevice): void {
    const needDevices =
      this.currentCards()
        .find((card) => card.id === toggle.id)
        ?.items.filter((element) => element.type === 'device') ?? [];

    for (const element of needDevices) {
      this.store.toggleDevices(element.id, toggle.toggle);
      this.store.toggleDeviceServer({
        id: element.id,
        state: toggle.toggle,
      });
    }
  }

  editCard(id: string): void {
    this.modal.entitiesConfiguration();
    this.store.openEditCard(id);
  }

  moveMinus(id: string): void {
    this.store.moveCardMinus(id);
  }

  movePlus(id: string): void {
    this.store.moveCardPlus(id);
  }

  deleteCard(id: string): void {
    this.store.deleteCard(id);
  }

  private computeCurrentCards(): CardType[] {
    return (
      this.tabs()?.find((tab) => tab.id === this.currentTub())?.cards ?? []
    );
  }
}
