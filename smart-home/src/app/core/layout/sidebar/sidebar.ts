import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import type { MatDrawer } from '@angular/material/sidenav';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Title } from '../../../shared/components/title/title';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatDividerModule } from '@angular/material/divider';
import { NavList } from './nav-list/nav-list';
import { Auth } from './auth/auth';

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
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.hidden]': 'hidden()',
  },
})
export class Sidebar {
  readonly content = viewChild.required<MatDrawer>('drawer');
  private readonly breakpointObserver = inject(BreakpointObserver);
  readonly hidden = signal(false);
  readonly isDesktop = toSignal(
    this.breakpointObserver.observe('(min-width: 840px)').pipe(
      map((result) => {
        const size = result.matches;
        this.hidden.set(!size);

        return size;
      }),
    ),
    { initialValue: false },
  );

  async toggle() {
    if (this.isDesktop()) {
      this.hidden.set(false);
    } else {
      this.hidden.set(!this.hidden());
      await this.content().toggle();
    }
  }
}
