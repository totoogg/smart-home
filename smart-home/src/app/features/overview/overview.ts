import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Header } from './header/header';
import { MatTabsModule } from '@angular/material/tabs';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataApi } from '../../core/services/data-api';
import { CardList } from './card-list/card-list';
import { Layout } from '../../core/layout/layout';

@Component({
  selector: 'app-overview',
  imports: [Header, MatTabsModule, CardList, Layout],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  dataApi = inject(DataApi);

  readonly currentTub = signal('');
  readonly data = toSignal(this.dataApi.getAll());
  readonly tabs = computed(() => this.dataApi.data()?.tabs);

  readonly cards = computed(
    () => this.dataApi.data()?.tabs.map((element) => element.cards)[0],
  );

  handleTab(id: string) {
    this.currentTub.set(id);
  }
}
