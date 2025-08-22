import { ActivatedRoute, Router } from '@angular/router';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CardList } from './card-list/card-list';
import { DataApi } from '../../core/services/data-api';
import { Header } from './header/header';
import { Layout } from '../../core/layout/layout';
import { Tab } from '../../core/types/types';
import { map } from 'rxjs';
import { Edit } from '../../core/services/edit';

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
  edit = inject(Edit);

  readonly params = toSignal(
    this.activeRoute.paramMap.pipe(
      takeUntilDestroyed(),
      map((parameterMap) => ({
        dashboardId: parameterMap.get('dashboardId') ?? '',
        tabId: parameterMap.get('tabId') ?? '',
      })),
    ),
  );

  readonly tabs = computed(this.computeTabs.bind(this));

  readonly activeTabId = computed(this.computeActiveTabId.bind(this));

  async handleTabSelected(tabId: string): Promise<void> {
    const parameters = this.params();
    await this.router.navigate(['/dashboard', parameters?.dashboardId, tabId]);
  }

  private computeTabs(): Tab[] {
    return this.dataApi.dataTabs()?.tabs ?? [];
  }

  private computeActiveTabId(): string {
    return this.params()?.tabId ?? '';
  }
}
