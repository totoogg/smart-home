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
import { DataApi } from '../../../core/services/data-api';
import { Edit } from '../../../core/services/edit';
import { MatIconModule } from '@angular/material/icon';
import { Modal } from '../../../core/services/modal';

@Component({
  selector: 'app-card-list',
  imports: [Card, MatIconModule],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  dataApi = inject(DataApi);
  edit = inject(Edit);
  modal = inject(Modal);
  readonly tabs = input<Tab[] | undefined>([]);
  readonly currentTub = input<string | undefined>('');

  readonly currentCards = computed(this.computeCurrentCards.bind(this));

  toggleCardDevice(toggle: ToggleCardDevice): void {
    this.dataApi.updateData(toggle.id, toggle.devices);
  }

  toggleGroupDevice(toggle: ToggleGroupDevice): void {
    this.dataApi.updateGroup(toggle.id, toggle.toggle);
  }

  private computeCurrentCards(): CardType[] {
    return (
      this.tabs()?.find((tab) => tab.id === this.currentTub())?.cards ?? []
    );
  }
}
