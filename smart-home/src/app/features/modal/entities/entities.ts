import { Card, ItemDevice, SaveDevice } from '../../../core/types/types';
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
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';
import { Close } from '../../../shared/components/close/close';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '../../../core/state/dashboard-signal-store';

@Component({
  selector: 'app-entities',
  imports: [MatIconModule, Close, ReactiveFormsModule, FormsModule],
  templateUrl: './entities.html',
  styleUrl: './entities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entities {
  readonly card = input<Card | null>();
  readonly devices = input<ItemDevice[]>([]);
  readonly handleSubmit = output<{
    id: string;
    title: string;
    devices: SaveDevice[];
  }>();
  readonly handleClose = output();
  readonly store = inject(Store);
  selectedValue = '';
  readonly formBuilder = inject(NonNullableFormBuilder);

  formEntities = this.formBuilder.group({
    title: [''],
    devices: this.formBuilder.array<SaveDevice[]>([]),
    select: [''],
  });

  constructor() {
    this.store.getDevices(null);

    effect(() => {
      const card = this.card();

      this.formEntities.controls.title.setValue(card?.title ?? '');

      for (const item of card?.items ?? []) {
        this.formEntities.controls.devices.push(
          this.formBuilder.control({
            label: item.label || '',
            icon: item.icon || '',
            status: false,
            id: item.id || '',
            type: item.type || '',
          }),
        );
      }
    });
  }

  onChange(event: Event): void {
    const selectedValue = event.target;
    if (selectedValue instanceof HTMLSelectElement) {
      const { value } = selectedValue;

      const device = this.store
        .editDevices()
        .find((element) => element.id === value);

      if (!device) return;

      this.formEntities.controls.devices.push(
        this.formBuilder.control({
          label: device.label,
          icon: device.icon,
          status: true,
          id: device.id,
          type: device.type,
        }),
      );
      this.formEntities.get('select')?.setValue('');
    }
  }

  getFormsControls(): FormArray<FormControl<SaveDevice>> {
    return this.formEntities.controls.devices;
  }

  delete(id: number): void {
    this.formEntities.controls.devices.removeAt(id);

    this.formEntities.updateValueAndValidity();
  }

  onSubmit(): void {
    const { title, devices } = this.formEntities.value;

    if (typeof title !== 'string' || !devices) {
      return;
    }

    this.handleSubmit.emit({ id: this.card()?.id ?? '', title, devices });
  }
}
