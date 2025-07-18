import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-nav-list',
  imports: [MatIconModule],
  templateUrl: './nav-list.html',
  styleUrl: './nav-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList {
  links = [
    { path: '/dashboard', title: 'Overview', icon: 'dashboard', active: true },
    { path: '/devices', title: 'About', icon: 'info', active: false },
  ];
}
