import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  input,
} from '@angular/core';
import { FormatSensorPipe } from '../../pipes/format-sensor-pipe';
import { MatIconModule } from '@angular/material/icon';
import { Item } from '../../../core/types/types';

@Component({
  selector: 'app-sensor',
  imports: [MatIconModule, FormatSensorPipe],
  templateUrl: './sensor.html',
  styleUrl: './sensor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sensor {
  readonly layout = input<string>();
  readonly data = input<Item>();

  @HostBinding('class')
  get hostClass(): string {
    return `${this.layout()}Sensor`;
  }
}
