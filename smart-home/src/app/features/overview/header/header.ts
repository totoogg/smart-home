import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { DataApi } from '../../../core/services/data-api';
import { MatIconModule } from '@angular/material/icon';
import type { Tab } from '../../../core/types/types';
import { Modal } from '../../../core/services/modal';
import { Edit } from '../../../core/services/edit';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule, MatIconModule],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  dataApi = inject(DataApi);
  modal = inject(Modal);
  edit = inject(Edit);
  readonly tabs = input.required<Tab[]>();
  readonly handleTabClick = output<string>();

  readonly activeTabIndex = signal<number | null>(null);

  readonly tabIds = computed(this.computeTabIds.bind(this));

  constructor() {
    const zero = 0;
    this.activeTabIndex.set(zero);
    effect(() => {
      const tabs = this.tabs();

      if (
        tabs.length > zero &&
        (this.activeTabIndex() ?? zero) >= tabs.length
      ) {
        this.activeTabIndex.set(zero);
      }
    });
  }

  onTabChanged(event: MatTabChangeEvent): void {
    const tabs = this.tabs();
    if (tabs.length > event.index) {
      const tab = tabs[event.index];
      this.handleTabClick.emit(tab.id);
      this.dataApi.updateTab(tab.id, tab.title);
    }
  }

  deleteCurrentDashboard() {
    this.modal.deleteDashboard();
  }

  editMode(data: boolean) {
    if (data) {
      this.edit.openEditMode();
    } else {
      this.edit.closeEditMode();
    }
  }

  createNewTab(event: MouseEvent) {
    event.stopPropagation();
    console.log('create Tab');
  }

  private computeTabIds(): string[] {
    return this.tabs().map((tab) => tab.id);
  }
}
