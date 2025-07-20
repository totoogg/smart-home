import type { PipeTransform } from '@angular/core';
import { Pipe } from '@angular/core';

@Pipe({
  name: 'formatSensor',
})
export class FormatSensorPipe implements PipeTransform {
  transform(
    value: number | undefined,
    unit: string | undefined,
    isWeather?: boolean,
  ): string {
    if (isWeather && unit) {
      return unit;
    }
    return `${value} ${unit}`;
  }
}
