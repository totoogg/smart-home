import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { Header } from './header/header';
import { DataApi } from '../../core/services/data-api';
import { CardList } from './card-list/card-list';
import { Layout } from '../../core/layout/layout';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-overview',
  imports: [Header, CardList, Layout],
  standalone: true,
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  dataApi = inject(DataApi);
  router = inject(Router);
  activeRoute = inject(ActivatedRoute);

  readonly params = toSignal(
    this.activeRoute.params.pipe(
      takeUntilDestroyed(),
      map((parameters) => ({
        dashboardId: parameters['dashboardId'] ?? '',
        tabId: parameters['tabId'] ?? '',
      })),
    ),
  );

  readonly tabs = computed(() => this.dataApi.dataTabs()?.tabs ?? []);

  readonly activeTabId = computed(() => (this.params()?.tabId ?? '') as string);

  handleTabSelected(tabId: string) {
    const parameters = this.params();
    if (parameters?.dashboardId) {
      void this.router.navigate(['/dashboard', parameters.dashboardId, tabId]);
    }
  }
}
