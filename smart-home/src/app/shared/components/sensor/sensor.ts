import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Item } from '../../../core/services/types';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sensor',
  imports: [MatIconModule],
  templateUrl: './sensor.html',
  styleUrl: './sensor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'layout() + "Sensor"',
  },
})
export class Sensor {
  readonly layout = input<string>();
  readonly data = input<Item>();
}
