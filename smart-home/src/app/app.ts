import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Sidebar } from './core/layout/sidebar/sidebar';
import { Header } from './core/layout/header/header';

@Component({
  selector: 'app-root',
  imports: [Sidebar, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
