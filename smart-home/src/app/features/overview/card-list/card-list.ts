import { ChangeDetectionStrategy, Component, input } from '@angular/core';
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
}
