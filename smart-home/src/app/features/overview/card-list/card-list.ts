import {
  Card as CardType,
  Tab,
  ToggleCardDevice,
  ToggleGroupDevice,
} from '../../../core/interfaces/types/models/types';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { Card } from '../../../shared/components/card/card';
import { DataApi } from '../../../core/services/data-api';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  dataApi = inject(DataApi);
  readonly tabs = input<Tab[] | undefined>([]);
  readonly currentTub = input<string | undefined>('');

  readonly currentCards = computed(this.computeCurrentCards.bind(this));

  toggleCardDevice(toggle: ToggleCardDevice): void {
    this.dataApi.updateData(toggle.id, toggle.devices);
  }

  toggleGroupDevice(toggle: ToggleGroupDevice): void {
    this.dataApi.updateGroup(toggle.id, toggle.toggle);
  }

  private computeCurrentCards(): CardType[][] {
    const currentTab = this.tabs()?.find((tab) => tab.id === this.currentTub()),
      divide = 3,
      end = -1,
      multiply = 2,
      start = 0,
      step = 1;

    let perColumn = 0;

    if (!currentTab) return [[], [], []];

    if (currentTab.id === 'overview') {
      return [
        currentTab.cards.slice(perColumn, step),
        currentTab.cards.slice(step, end),
        currentTab.cards.slice(end),
      ];
    }

    perColumn = Math.ceil(currentTab.cards.length / divide);

    return [
      currentTab.cards.slice(start, perColumn),
      currentTab.cards.slice(perColumn, perColumn * multiply),
      currentTab.cards.slice(perColumn * multiply),
    ];
  }
}
