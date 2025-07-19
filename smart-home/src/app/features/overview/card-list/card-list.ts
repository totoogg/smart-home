import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import type { Tab } from '../../../core/services/types';
import { Card } from '../../../shared/components/card/card';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  readonly tabs = input<Tab[] | undefined>([]);
  readonly currentTub = input<string | undefined>('');

  readonly currentCards = computed(() => {
    const currentTab = this.tabs()?.find((tab) => tab.id === this.currentTub());

    if (!currentTab) return [[], [], []];

    if (currentTab.id === 'overview') {
      return [
        currentTab.cards.slice(0, 1),
        currentTab.cards.slice(1, -1),
        currentTab.cards.slice(-1),
      ];
    }

    const perColumn = Math.ceil(currentTab.cards.length / 3);
    return [
      currentTab.cards.slice(0, perColumn),
      currentTab.cards.slice(perColumn, perColumn * 2),
      currentTab.cards.slice(perColumn * 2),
    ];
  });
}
