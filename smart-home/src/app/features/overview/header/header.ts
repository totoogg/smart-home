import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import type { MatTabChangeEvent } from '@angular/material/tabs';
import { MatTabsModule } from '@angular/material/tabs';
import type { Tab } from '../../../core/services/types';
import { DataApi } from '../../../core/services/data-api';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  dataApi = inject(DataApi);

  readonly tabs = input<Tab[]>();
  readonly handleTabClick = output<string>();

  onTabChanged(event: MatTabChangeEvent) {
    const { index } = event;
    const tab = this.tabs()?.[index];

    if (tab) {
      this.dataApi.updateTab(tab.id);
      this.handleTabClick.emit(tab.id);
    }
  }
}
