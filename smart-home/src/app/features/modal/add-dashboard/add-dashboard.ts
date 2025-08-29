import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { Close } from '../../../shared/components/close/close';
import { MatIconModule } from '@angular/material/icon';
import { ModalDashboard } from '../../../core/types/modal';
import { Store } from '../../../core/state/dashboard-signal-store';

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
  readonly formBuilder = inject(NonNullableFormBuilder);
  store = inject(Store);
  readonly maxLengthId = 30;
  readonly maxLengthTitle = 50;
  readonly minLength = 3;

  dashboardForm = this.formBuilder.group({
    id: [
      '',
      [
        Validators.required,
        Validators.maxLength(this.maxLengthId),
        Validators.minLength(this.minLength),
        this.validatorId.bind(this),
      ],
    ],
    title: [
      '',
      [
        Validators.required,
        Validators.maxLength(this.maxLengthTitle),
        Validators.minLength(this.minLength),
      ],
    ],
    icon: ['', Validators.required],
  });

  validatorId(control: AbstractControl): ValidationErrors | null {
    const id = typeof control.value === 'string' ? control.value : '';
    this.store.updateCreateDashboardId(id.toLocaleLowerCase());

    if (!this.store.uniqueDashboard()) {
      return null;
    }
    return { idValidator: true };
  }

  onSubmit(): void {
    const { icon, id, title } = this.dashboardForm.value;
    if (this.dashboardForm.valid) {
      this.handleSubmit.emit({
        icon: icon ?? '',
        id: (id ?? '').toLocaleLowerCase(),
        title: title ?? '',
      });
      this.store.updateCreateDashboardId('');
      this.handleClose.emit();
    }
  }
}
