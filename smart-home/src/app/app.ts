import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Layout } from './core/layout/layout';
import { Overview } from './features/overview/overview';

@Component({
  selector: 'app-root',
  imports: [Layout, Overview],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
