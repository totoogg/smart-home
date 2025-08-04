import type { OnDestroy, OnInit } from '@angular/core';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataApi } from '../../../services/data-api';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { PartialLinkActiveDirective } from '../../../../shared/directives/partial-link-active';
import { filter, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-nav-list',
  imports: [MatIconModule, RouterLink, PartialLinkActiveDirective],
  templateUrl: './nav-list.html',
  styleUrl: './nav-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList implements OnInit, OnDestroy {
  data = inject(DataApi);
  router = inject(Router);

  private readonly destroy$ = new Subject<void>();

  constructor() {
    void this.data.initializeDashboard();
  }

  ngOnInit() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.updateActiveState(event.url);
      });
  }

  private updateActiveState(url: string): void {
    const dashboard = Number(url.split('/').at(-1));

    if (dashboard) {
      void this.data.getTabById(this.data.dataDashboards()[dashboard - 1].id);
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
