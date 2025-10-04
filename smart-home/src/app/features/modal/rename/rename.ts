import {
  ChangeDetectionStrategy,
  Component,
  OnChanges,
  OnInit,
  SimpleChanges,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Close } from '../../../shared/components/close/close';

@Component({
  selector: 'app-rename',
  imports: [Close, ReactiveFormsModule],
  templateUrl: './rename.html',
  styleUrl: './rename.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rename implements OnInit, OnChanges {
  readonly title = input<string | null>(null);
  readonly create = input<boolean>(false);
  readonly component = input<boolean>(true);
  readonly handleRename = output<string>();
  readonly handleClose = output();
  readonly formBuilder = inject(NonNullableFormBuilder);
  readonly maxLength = 50;
  readonly minLength = 3;

  modalForm = this.formBuilder.group({
    title: [
      '',
      [
        Validators.required,
        Validators.maxLength(this.maxLength),
        Validators.minLength(this.minLength),
      ],
    ],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if ('title' in changes || 'create' in changes) {
      this.updateFormValue();
    }
  }

  ngOnInit(): void {
    this.updateFormValue();
  }

  onSubmit(): void {
    if (this.modalForm.valid) {
      const formValue = this.modalForm.getRawValue();
      this.handleRename.emit(formValue.title);
      this.handleClose.emit();
    }
  }

  private updateFormValue(): void {
    const titleValue = this.create() ? '' : (this.title() ?? '');
    this.modalForm.controls.title.setValue(titleValue);
  }
}
