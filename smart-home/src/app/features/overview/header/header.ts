import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import type { MatTabChangeEvent } from '@angular/material/tabs';
import { MatTabsModule } from '@angular/material/tabs';
import type { Tab } from '../../../core/services/data-api.model';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly tabs = input<Omit<Tab, 'cards'>[]>();
  readonly handleTabClick = output<string>();

  onTabChanged(event: MatTabChangeEvent) {
    const { index } = event;
    const tab = this.tabs()?.[index];

    if (tab) {
      this.handleTabClick.emit(tab.id);
    }
  }
}
