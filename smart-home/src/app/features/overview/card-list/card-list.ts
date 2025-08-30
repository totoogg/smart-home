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
import { DashboardState } from '../../../core/services/dashboard-state';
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
  state = inject(DashboardState);
  edit = inject(Edit);
  modal = inject(Modal);
  readonly tabs = input<Tab[] | undefined>([]);
  readonly currentTub = input<string | undefined>('');

  readonly currentCards = computed(this.computeCurrentCards.bind(this));

  toggleCardDevice(toggle: ToggleCardDevice): void {
    this.state.updateData(toggle.id, toggle.devices);
  }

  toggleGroupDevice(toggle: ToggleGroupDevice): void {
    this.state.updateGroup(toggle.id, toggle.toggle);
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
