import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatSensor',
})
export class FormatSensorPipe implements PipeTransform {
  // eslint-disable-next-line @typescript-eslint/class-methods-use-this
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
