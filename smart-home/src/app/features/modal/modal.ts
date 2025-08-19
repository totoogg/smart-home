import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AddDashboard } from './add-dashboard/add-dashboard';
import { Modal as ModalService } from '../../core/services/modal';
import { ModalAddDashboard } from '../../core/services/modal-add-dashboard';
import { DeleteDashboard } from './delete-dashboard/delete-dashboard';
import { DataApi } from '../../core/services/data-api';

@Component({
  selector: 'app-modal',
  imports: [AddDashboard, DeleteDashboard],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modal {
  modal = inject(ModalService);
  dashboard = inject(ModalAddDashboard);
  data = inject(DataApi);

  close(e: MouseEvent) {
    const targetClass = (e.target as HTMLElement).className;
    if (targetClass === 'modal') {
      this.modal.close();
    }
  }
}
