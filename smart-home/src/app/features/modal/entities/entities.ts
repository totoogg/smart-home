import { Card, ItemDevice, SaveDevice } from '../../../core/types/types';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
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
import { Subject } from 'rxjs';

@Component({
  selector: 'app-entities',
  imports: [MatIconModule, Close, ReactiveFormsModule, FormsModule],
  templateUrl: './entities.html',
  styleUrl: './entities.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entities implements OnInit, OnDestroy {
  readonly card = input<Card | null>();
  readonly devices = input<ItemDevice[]>([]);
  readonly handleSubmit = output<{
    id: string;
    title: string;
    devices: SaveDevice[];
  }>();
  readonly handleClose = output();
  readonly store = inject(Store);
  readonly formBuilder = inject(NonNullableFormBuilder);

  formEntities = this.formBuilder.group({
    title: [''],
    devices: this.formBuilder.array<FormControl<SaveDevice>>([]),
    select: [''],
  });

  private readonly destroy$ = new Subject<void>();

  get devicesArray(): FormArray<FormControl<SaveDevice>> {
    return this.formEntities.controls.devices;
  }

  ngOnInit(): void {
    this.store.getDevices(null);

    this.updateFormFromCard();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onChange(event: Event): void {
    const { target } = event;
    if (!(target instanceof HTMLSelectElement)) return;
    const selectedElement = target;
    const { value } = selectedElement;

    const device = this.store
      .editDevices()
      .find((element) => element.id === value);

    if (!device) return;

    this.devicesArray.push(
      this.formBuilder.control({
        label: device.label,
        icon: device.icon,
        status: true,
        id: device.id,
        type: device.type,
      }),
    );

    this.formEntities.controls.select.setValue('');
  }

  onSubmit(): void {
    if (this.formEntities.valid) {
      const formValue = this.formEntities.getRawValue();

      this.handleSubmit.emit({
        id: this.card()?.id ?? '',
        title: formValue.title,
        devices: formValue.devices,
      });
    }
  }

  deleteDevice(index: number): void {
    this.devicesArray.removeAt(index);
  }

  private updateFormFromCard(): void {
    const card = this.card();

    this.formEntities.controls.title.setValue(card?.title ?? '');

    this.devicesArray.clear();

    for (const item of card?.items ?? []) {
      this.devicesArray.push(
        this.formBuilder.control({
          label: item.label || '',
          icon: item.icon || '',
          status: false,
          id: item.id || '',
          type: item.type || '',
        }),
      );
    }
  }
}
