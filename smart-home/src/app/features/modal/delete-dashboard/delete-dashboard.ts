import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { Close } from '../../../shared/components/close/close';

@Component({
  selector: 'app-delete-dashboard',
  imports: [Close],
  templateUrl: './delete-dashboard.html',
  styleUrl: './delete-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeleteDashboard {
  readonly id = input<string | null>(null);
  readonly title = input<string | null>(null);
  readonly idTab = input<string | null>(null);
  readonly titleTab = input<string | null>(null);
  readonly deleteTab = input<boolean>(false);
  readonly handleDelete = output<string | null>();
  readonly handleClose = output();
}
