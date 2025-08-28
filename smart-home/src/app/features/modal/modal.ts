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

  readonly renameComponent = computed(() => {
    if (this.modal.showModal() === 'renameDashboard') {
      return this.store.currentDashboardTitle();
    }
    return this.store.currentTabTitle();
  });

  close(event: MouseEvent | KeyboardEvent): void {
    const { target } = event;

    if (target instanceof HTMLDivElement && target.className === 'modal') {
      this.modal.close();
    }
  }

  deleteDashboard(id: string | null): void {
    this.dashboard.deleteDashboard(id);
    this.modal.close();
  }

  rename(e: string): void {
    if (this.modal.showModal() === 'renameDashboard') {
      console.log('renameDashboard', e);
    } else {
      console.log('renameTab', e);
    }
  }
}
