import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Close } from '../../../shared/components/close/close';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalDashboard } from '../../../core/types/modal';

@Component({
  selector: 'app-add-dashboard',
  imports: [MatIconModule, Close, ReactiveFormsModule],
  templateUrl: './add-dashboard.html',
  styleUrl: './add-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddDashboard {
  readonly icons = input<{ icon: string; name: string }[]>([]);
  readonly handleSubmit = output<ModalDashboard>();
  readonly handleClose = output();

  readonly formBuilder = inject(FormBuilder);

  dashboard = this.formBuilder.group({
    id: [
      '',
      [Validators.required, Validators.maxLength(30), Validators.minLength(3)],
    ],
    title: [
      '',
      [Validators.required, Validators.maxLength(50), Validators.minLength(3)],
    ],
    icon: ['', Validators.required],
  });

  onSubmit() {
    const { icon, id, title } = this.dashboard.value;
    if (this.dashboard.valid) {
      this.handleSubmit.emit({
        icon: icon ?? '',
        id: id ?? '',
        title: title ?? '',
      });
    }
  }
}
