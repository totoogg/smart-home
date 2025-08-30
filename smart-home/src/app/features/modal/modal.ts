import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { AddCard } from './add-card/add-card';
import { AddDashboard } from './add-dashboard/add-dashboard';
import { DeleteDashboard } from './delete-dashboard/delete-dashboard';
import { Edit } from '../../core/services/edit';
import { Entities } from './entities/entities';
import { ModalAddDashboard } from '../../core/services/modal-add-dashboard';
import { Modal as ModalService } from '../../core/services/modal';
import { Rename } from './rename/rename';
import { SaveDevice } from '../../core/types/types';
import { Store } from '../../core/state/dashboard-signal-store';

@Component({
  selector: 'app-modal',
  imports: [AddDashboard, DeleteDashboard, Rename, AddCard, Entities],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modal {
  modal = inject(ModalService);
  edit = inject(Edit);
  dashboard = inject(ModalAddDashboard);
  store = inject(Store);

  readonly renameComponent = computed(this.computeRenameComponent.bind(this));

  close(event: MouseEvent | KeyboardEvent): void {
    const { target } = event;

    if (target instanceof HTMLDivElement && target.className === 'modal') {
      this.modal.close();
    }
  }

  deleteDashboard(id: string | null): void {
    if (this.modal.showModal() === 'deleteDashboard') {
      this.dashboard.deleteDashboard(id);
    } else {
      this.store.deleteTab(id);
    }

    this.modal.close();
  }

  rename(name: string): void {
    if (this.modal.showModal() === 'renameDashboard') {
      this.store.updateCurrentDashboardTittle(name);
    } else if (this.modal.showModal() === 'addTab') {
      this.store.addNewTab(name);
    } else {
      this.store.editCurrentTab(name);
    }
    this.modal.close();
  }

  addCard(name: string): void {
    switch (name) {
      case 'glance': {
        this.store.addNewCard('horizontalLayout');

        break;
      }
      case 'entities': {
        this.store.addNewCard('verticalLayout');

        break;
      }
      case 'entity': {
        this.store.addNewCard('singleDevice');

        break;
      }
      default: {
        break;
      }
    }

    this.modal.close();
  }

  saveCard(event: { id: string; title: string; devices: SaveDevice[] }): void {
    this.store.updateCard(event);
    this.modal.close();
  }

  private computeRenameComponent(): string {
    if (this.modal.showModal() === 'renameDashboard') {
      return this.store.currentDashboardTitle() ?? '';
    }
    return this.store.currentTabTitle() ?? '';
  }
}
