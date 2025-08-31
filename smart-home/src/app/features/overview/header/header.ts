import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import type { Tab, TabParameters } from '../../../core/types/types';
import { Edit } from '../../../core/services/edit';
import { MatIconModule } from '@angular/material/icon';
import { Modal } from '../../../core/services/modal';
import { Store } from '../../../core/state/dashboard-signal-store';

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
  store = inject(Store);
  readonly currentTab = input<string | null>(null);
  readonly currentDashboardTitle = input<string | null>(null);

  readonly tabs = input.required<Tab[]>();
  readonly handleTabClick = output<TabParameters>();

  readonly tabIds = computed(this.computeTabIds.bind(this));

  constructor() {
    const zero = 0;
    this.store.updateActiveTabIndex(zero);
    effect(() => {
      const tabs = this.tabs();

      if (
        tabs.length > zero &&
        (this.store.activeTabIndex() ?? zero) >= tabs.length
      ) {
        this.store.updateActiveTabIndex(zero);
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
      this.store.editDashboard();
    } else {
      this.edit.closeEditMode();
      this.store.cancelEditDashboard();
    }
  }

  moveLeft(allow: boolean): void {
    if (!allow) {
      this.store.moveTabLeft();
      this.store.updateActiveTabIndexMinus();
    }
  }

  moveRight(allow: boolean): void {
    if (!allow) {
      this.store.moveTabRight();
      this.store.updateActiveTabIndexPlus();
    }
  }

  createNewTab(event: MouseEvent): void {
    event.stopPropagation();
    this.modal.addTab();
  }

  deleteTab(event: MouseEvent): void {
    event.stopPropagation();
    this.modal.deleteTab();
  }

  private computeTabIds(): string[] {
    return this.tabs().map((tab) => tab.id);
  }
}
