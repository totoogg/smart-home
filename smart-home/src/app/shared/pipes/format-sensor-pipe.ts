import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatSensor',
})
export class FormatSensorPipe implements PipeTransform {
  transform(
    value: number | undefined,
    unit: string | undefined,
    isWeather?: boolean,
  ): string {
    if (isWeather === true && typeof unit === 'string') {
      return unit;
    }
    return `${value} ${unit}`;
  }
}
