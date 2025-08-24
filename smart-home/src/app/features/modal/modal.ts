import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { AddCard } from './add-card/add-card';
import { AddDashboard } from './add-dashboard/add-dashboard';
import { DataApi } from '../../core/services/data-api';
import { DeleteDashboard } from './delete-dashboard/delete-dashboard';
import { ModalAddDashboard } from '../../core/services/modal-add-dashboard';
import { Modal as ModalService } from '../../core/services/modal';
import { Rename } from './rename/rename';

@Component({
  selector: 'app-modal',
  imports: [AddDashboard, DeleteDashboard, Rename, AddCard],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modal {
  modal = inject(ModalService);
  dashboard = inject(ModalAddDashboard);
  data = inject(DataApi);

  readonly renameComponent = computed(() => {
    if (this.modal.showModal() === 'renameDashboard') {
      this.data.currentDashboardTitle();
    }
    return this.data.currentTabTitle();
  });

  close(e: MouseEvent) {
    const targetClass = (e.target as HTMLElement).className;
    if (targetClass === 'modal') {
      this.modal.close();
    }
  }

  rename(e: string) {
    if (this.modal.showModal() === 'renameDashboard') {
      console.log('renameDashboard', e);
    } else {
      console.log('renameTab', e);
    }
  }
}
