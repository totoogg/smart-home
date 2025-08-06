import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';
import { DataApi } from '../../../services/data-api';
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
  data = inject(DataApi);
  router = inject(Router);

  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.data.initializeDashboard().catch(() => {
      this.data.currentTab.set(null);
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
          this.data.currentTab.set(null);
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
      await this.data.getTabById(
        this.data.dataDashboards()[dashboard - arrayIndex].id,
      );
    }
  }
}
