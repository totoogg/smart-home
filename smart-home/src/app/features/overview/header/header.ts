import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  effect,
  signal,
  computed,
  inject,
} from '@angular/core';
import type { MatTabChangeEvent } from '@angular/material/tabs';
import { MatTabsModule } from '@angular/material/tabs';
import type { Tab } from '../../../core/services/types';
import { DataApi } from '../../../core/services/data-api';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  dataApi = inject(DataApi);
  readonly tabs = input.required<Tab[]>();
  readonly handleTabClick = output<string>();

  readonly activeTabIndex = signal(0);

  readonly tabIds = computed(() => this.tabs().map((tab) => tab.id));

  constructor() {
    effect(() => {
      const tabs = this.tabs();
      if (tabs.length > 0 && this.activeTabIndex() >= tabs.length) {
        this.activeTabIndex.set(0);
      }
    });
  }

  onTabChanged(event: MatTabChangeEvent) {
    const tabs = this.tabs();
    if (tabs.length > event.index) {
      const tab = tabs[event.index];
      this.handleTabClick.emit(tab.id);
      this.dataApi.updateTab(tab.id);
    }
  }
}
