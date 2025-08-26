import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';
import { DashboardState } from '../../../services/dashboard-state';
import { MatIconModule } from '@angular/material/icon';
import { PartialLinkActiveDirective } from '../../../../shared/directives/partial-link-active';

@Component({
  selector: 'app-nav-list',
  imports: [MatIconModule, RouterLink, PartialLinkActiveDirective],
  templateUrl: './nav-list.html',
  styleUrl: './nav-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList implements OnInit, OnDestroy {
  state = inject(DashboardState);
  router = inject(Router);

  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.state
      .initializeDashboard()
      .then(async (data) => {
        const zero = 0;
        if (data.length > zero) {
          const [firstDashboard] = data;
          const firstTab = this.state.dataTabs()?.tabs[zero];

          if (firstTab) {
            await this.router.navigate([
              '/dashboard',
              firstDashboard.id,
              firstTab.id,
            ]);
          }
        } else {
          await this.router.navigate(['/dashboard', null, null]);
        }
      })
      .catch(async () => {
        this.state.currentTab.set(null);
        await this.router.navigate(['/dashboard', null, null]);
      });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.updateActiveState(event.url).catch(() => {
          this.state.currentTab.set(null);
        });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private async updateActiveState(url: string): Promise<void> {
    const arrayIndex = 1,
      dashboard = Number(url.split('/').at(-arrayIndex));

    if (dashboard) {
      const { id } = this.state.dataDashboards()[dashboard - arrayIndex];
      await this.state.getTabById(id);
      await this.router.navigate(['/dashboard', id, this.state.currentTab()]);
    }
  }
}
