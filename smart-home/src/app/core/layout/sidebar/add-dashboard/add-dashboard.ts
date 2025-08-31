import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Modal } from '../../../services/modal';

@Component({
  selector: 'app-add-dashboard',
  imports: [MatIconModule],
  templateUrl: './add-dashboard.html',
  styleUrl: './add-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddDashboard {
  modal = inject(Modal);

  addDashboard(): void {
    this.modal.showAddDashboard();
  }
}
