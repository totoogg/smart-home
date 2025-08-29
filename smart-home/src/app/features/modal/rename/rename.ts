import {
  ChangeDetectionStrategy,
  Component,
  effect,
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
export class Rename {
  readonly title = input<string | null>(null);
  readonly create = input<boolean>(false);
  readonly component = input<boolean>(true);
  readonly handleRename = output<string | null>();
  readonly handleClose = output();
  readonly formBuilder = inject(NonNullableFormBuilder);
  readonly maxLength = 50;
  readonly minLength = 3;

  modalForm = this.formBuilder.group({
    title: [
      this.create() ? '' : this.title(),
      [
        Validators.required,
        Validators.maxLength(this.maxLength),
        Validators.minLength(this.minLength),
      ],
    ],
  });

  constructor() {
    effect(() => {
      const titleValue = this.create() ? '' : this.title();
      this.modalForm.controls.title.setValue(titleValue ?? '');
    });
  }

  onSubmit(): void {
    const { title } = this.modalForm.value;
    if (this.modalForm.valid) {
      this.handleRename.emit(title ?? '');
      this.handleClose.emit();
    }
  }
}
