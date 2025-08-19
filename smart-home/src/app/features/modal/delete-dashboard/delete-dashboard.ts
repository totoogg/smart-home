import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { Close } from '../../../shared/components/close/close';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-delete-dashboard',
  imports: [Close, UpperCasePipe],
  templateUrl: './delete-dashboard.html',
  styleUrl: './delete-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeleteDashboard {
  readonly id = input<string | null>(null);
  readonly handleDelete = output<string | null>();
  readonly close = output();
}
