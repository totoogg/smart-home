import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import { Close } from '../../../shared/components/close/close';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-card',
  imports: [Close, MatIconModule],
  templateUrl: './add-card.html',
  styleUrl: './add-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCard {
  readonly handleClose = output();
  readonly handleChoose = output<string>();

  readonly chosen = signal<null | string>(null);

  addCard(): void {
    const chosen = this.chosen();
    if (typeof chosen === 'string') {
      this.handleChoose.emit(chosen);
    }
  }

  chooseCard(name: string): void {
    this.chosen.set(name);
  }
}
