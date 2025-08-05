import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import type { Tab } from '../../../core/interfaces/types/models/types';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly tabs = input<Tab[]>();
  readonly handleTabClick = output<string>();

  onTabChanged(event: MatTabChangeEvent): void {
    const { index } = event,
      tab = this.tabs()?.[index];

    if (tab) {
      this.handleTabClick.emit(tab.id);
    }
  }
}
