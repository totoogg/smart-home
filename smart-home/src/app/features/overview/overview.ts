import { Card, Tab } from '../../core/interfaces/types/models/types';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CardList } from './card-list/card-list';
import { DataApi } from '../../core/services/data-api';
import { Header } from './header/header';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-overview',
  imports: [Header, MatTabsModule, CardList],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  dataApi = inject(DataApi);

  readonly currentTub = signal('');
  readonly tabs = computed(this.computeTabs.bind(this));

  readonly cards = computed(this.computeCards.bind(this));

  constructor() {
    this.dataApi.getAll();
  }

  handleTab(id: string): void {
    this.currentTub.set(id);
    this.dataApi.updateTab(id);
  }

  private computeTabs(): Tab[] {
    return this.dataApi.data()?.tabs ?? [];
  }

  private computeCards(): Card[] | undefined {
    const index = 0;

    return this.dataApi.data()?.tabs.map((element) => element.cards)[index];
  }
}
