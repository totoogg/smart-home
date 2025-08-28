import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';
import { Card } from '../../../core/types/types';
import { Close } from '../../../shared/components/close/close';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '../../../core/state/dashboard-signal-store';

@Component({
  selector: 'app-entities',
  imports: [MatIconModule, Close, ReactiveFormsModule],
  templateUrl: './entities.html',
  styleUrl: './entities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entities {
  readonly card = input<Card | null>();
  readonly devices = input<Card[]>([]);
  readonly handleSubmit = output();
  readonly handleClose = output();
  readonly store = inject(Store);

  readonly formBuilder = inject(NonNullableFormBuilder);

  form = this.formBuilder.group({
    id: [''],
    devices: this.formBuilder.array([
      this.formBuilder.control({ label: '', icon: '' }),
    ]),
  });

  constructor() {
    this.store.getDevices(null);

    effect(() => {
      for (const item of this.card()?.items ?? [])
        this.form.controls.devices.push(
          this.formBuilder.control({
            label: item.label || '',
            icon: item.icon || '',
          }),
        );
    });
  }

  addDevice() {
    this.form.controls.devices.push(
      this.formBuilder.control({ label: '1', icon: '2' }),
    );
  }

  getFormsControls(): FormArray<FormControl<{ label: string; icon: string }>> {
    return this.form.controls.devices;
  }

  onSubmit() {
    // Const { icon, id, title } = this.dashboard.value;
    // if (this.dashboard.valid) {
    //   This.handleSubmit.emit({
    //     icon: icon ?? '',
    //     id: id ?? '',
    //     title: title ?? '',
    //   });
    // }
  }
}
