import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AddDashboard } from './add-dashboard/add-dashboard';
import { Modal as ModalService } from '../../core/services/modal';
import { ModalAddDashboard } from '../../core/services/modal-add-dashboard';

@Component({
  selector: 'app-modal',
  imports: [AddDashboard],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modal {
  modal = inject(ModalService);
  dashboard = inject(ModalAddDashboard);

  close(e: MouseEvent) {
    const targetClass = (e.target as HTMLElement).className;
    if (targetClass === 'modal') {
      this.modal.close();
    }
  }
}
