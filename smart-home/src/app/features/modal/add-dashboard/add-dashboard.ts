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
  OnDestroy,
  OnInit,
  inject,
  input,
  output,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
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
export class AddDashboard implements OnInit, OnDestroy {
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
        this.idUniqueValidator.bind(this),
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

  private readonly destroy$ = new Subject<void>();
  private readonly EMPTY_LENGTH = 0;

  ngOnInit(): void {
    this.dashboardForm.controls.id.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((id) => {
        this.store.updateCreateDashboardId(id.toLowerCase());
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.store.updateCreateDashboardId('');
  }

  onSubmit(): void {
    if (this.dashboardForm.valid) {
      const formValue = this.dashboardForm.getRawValue();

      this.handleSubmit.emit({
        icon: formValue.icon,
        id: formValue.id.toLowerCase(),
        title: formValue.title,
      });

      this.handleClose.emit();
    }
  }

  getFieldError(fieldName: 'id' | 'title' | 'icon'): string {
    const { touched, errors, value } = this.dashboardForm.controls[fieldName];
    if (!touched) return '';

    if (!errors) return '';

    if (value.length === this.EMPTY_LENGTH) {
      return `Please enter a ${fieldName}`;
    }
    if (Boolean(errors['minlength'])) {
      return `The ${fieldName} is too short`;
    }
    if (Boolean(errors['maxlength'])) {
      return `The ${fieldName} is too long`;
    }
    if (Boolean(errors['idNotUnique']) && value) {
      return 'The id is not unique';
    }
    return '';
  }

  getIconError(): string {
    const control = this.dashboardForm.controls.icon;
    return control.touched && control.value.length === this.EMPTY_LENGTH
      ? 'Please select icon'
      : '';
  }

  private idUniqueValidator(control: AbstractControl): ValidationErrors | null {
    const id =
      typeof control.value === 'string' ? control.value.toLowerCase() : '';

    if (!id) {
      return null;
    }

    if (this.store.uniqueDashboard()) {
      return { idNotUnique: true };
    }

    return null;
  }
}
