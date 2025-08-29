import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { AddDashboard } from './add-dashboard/add-dashboard';
import { Auth } from './auth/auth';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { NavList } from './nav-list/nav-list';
import { Title } from '../../../shared/components/title/title';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-sidebar',
  imports: [
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    Title,
    MatDividerModule,
    NavList,
    Auth,
    AddDashboard,
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  readonly edit = input();
  readonly content = viewChild.required<MatDrawer>('drawer');
  readonly hidden = signal(false);
  readonly breakpointObserver = inject(BreakpointObserver);
  readonly isDesktop = toSignal(
    this.breakpointObserver.observe('(min-width: 900px)').pipe(
      map((result) => {
        const size = result.matches;
        this.hidden.set(!size);

        return size;
      }),
    ),
    { initialValue: false },
  );

  @HostBinding('class.hidden')
  get hostClass(): string {
    return `${this.hidden()}`;
  }

  async toggle(): Promise<void> {
    if (this.isDesktop()) {
      this.hidden.set(false);
    } else {
      this.hidden.set(!this.hidden());
      await this.content().toggle();
    }
  }
}
