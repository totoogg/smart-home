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
import type { Tab, TabParameters } from '../../../core/types/types';
import { Edit } from '../../../core/services/edit';
import { MatIconModule } from '@angular/material/icon';
import { Modal } from '../../../core/services/modal';

@Component({
  selector: 'app-header',
  imports: [MatTabsModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  modal = inject(Modal);
  edit = inject(Edit);
  readonly currentTab = input<string | null>(null);
  readonly currentDashboardTitle = input<string | null>(null);
  readonly tabs = input.required<Tab[]>();
  readonly handleTabClick = output<TabParameters>();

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
      const { id, title } = tabs[event.index];
      this.handleTabClick.emit({ id, title });
    }
  }

  deleteCurrentDashboard(): void {
    this.modal.deleteDashboard();
  }

  editMode(data: boolean): void {
    if (data) {
      this.edit.openEditMode();
    } else {
      this.edit.closeEditMode();
    }
  }

  createNewTab(event: MouseEvent): void {
    event.stopPropagation();
    console.log('create Tab');
  }

  private computeTabIds(): string[] {
    return this.tabs().map((tab) => tab.id);
  }
}
