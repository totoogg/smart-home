import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { Close } from '../../../shared/components/close/close';

@Component({
  selector: 'app-rename',
  imports: [Close],
  templateUrl: './rename.html',
  styleUrl: './rename.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rename {
  readonly title = input<string | null>(null);
  readonly component = input<boolean>(true);
  readonly handleRename = output<string | null>();
  readonly handleClose = output();
}
