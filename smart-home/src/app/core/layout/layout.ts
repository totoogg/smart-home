import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Edit } from '../services/edit';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-layout',
  imports: [Sidebar],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  edit = inject(Edit);
}
