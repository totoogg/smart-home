import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  effect,
  inject,
} from '@angular/core';
import { Dashboards, Data } from '../../../types/types';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { PartialLinkActiveDirective } from '../../../../shared/directives/partial-link-active';
import { Store } from '../../../state/dashboard-signal-store';

@Component({
  selector: 'app-nav-list',
  imports: [MatIconModule, RouterLink, PartialLinkActiveDirective],
  templateUrl: './nav-list.html',
  styleUrl: './nav-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList implements OnInit, OnDestroy {
  router = inject(Router);
  readonly store = inject(Store);
  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.store.initializeDashboards(null);
    this.setupNavigationEffect();
    this.setupInitializationEffect();
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.updateActiveState(event.url);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  private setupNavigationEffect(): void {
    effect(() => {
      const currentTab = this.store.currentTab();
      const currentDashboardId = this.store.currentDashboardId();

      this.router
        .navigate([
          '/dashboard',
          currentDashboardId ?? 'empty',
          currentTab ?? 'empty',
        ])
        .catch(() => {
          this.store.updateCurrentTab(null);
        });
    });
  }

  private setupInitializationEffect(): void {
    effect(() => {
      const dashboards = this.store.dashboards();
      const dataTabs = this.store.dataTabs();
      const loading = this.store.loading();
      const zero = 0;

      if (!loading) {
        if (dashboards.length > zero && dataTabs) {
          if (this.store.isInitial()) {
            this.navigateToFirstDashboard(dashboards, dataTabs).catch(() => {
              this.store.updateCurrentTab(null);
            });
          }
        } else if (dashboards.length === zero) {
          this.navigateToEmptyState().catch(() => {
            this.store.updateCurrentTab(null);
          });
        }
      }
    });
  }

  private updateActiveState(url: string): void {
    const arrayIndex = 1,
      dashboardIndex = Number(url.split('/').at(-arrayIndex));

    if (dashboardIndex) {
      this.store.updateCurrentDashboard(null);
      this.store.updateCurrentDashboardTittle(null);
      const dashboards = this.store.dashboards();
      const { id, title } = dashboards[dashboardIndex - arrayIndex];
      this.store.updateCurrentDashboard(id);
      this.store.updateCurrentDashboardTittle(title);
      this.store.updateIsInitial();
      this.store.getTabById(id);
    }
  }

  private async navigateToFirstDashboard(
    dashboards: Dashboards[],
    dataTabs: Data,
  ): Promise<void> {
    try {
      const zero = 0;
      const [firstDashboard] = dashboards;
      const firstTab = dataTabs.tabs[zero];

      this.store.updateCurrentDashboard(firstDashboard.id);
      this.store.updateCurrentDashboardTittle(firstDashboard.title);

      await this.router.navigate([
        '/dashboard',
        firstDashboard.id,
        firstTab.id,
      ]);
    } catch {
      await this.navigateToEmptyState();
    }
  }

  private async navigateToEmptyState(): Promise<void> {
    this.store.updateCurrentTab(null);
    await this.router.navigate(['/dashboard', null, null]);
  }
}
