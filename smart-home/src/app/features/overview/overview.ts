import { ActivatedRoute, Router } from '@angular/router';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { Tab, TabParameters } from '../../core/types/types';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CardList } from './card-list/card-list';
import { Edit } from '../../core/services/edit';
import { Header } from './header/header';
import { Layout } from '../../core/layout/layout';
import { Store } from '../../core/state/dashboard-signal-store';
import { map } from 'rxjs';

@Component({
  selector: 'app-overview',
  imports: [Header, CardList, Layout],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  store = inject(Store);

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

  async handleTabSelected(tab: TabParameters): Promise<void> {
    const parameters = this.params();
    this.store.updateCurrentTab(tab.id);
    this.store.updateCurrentTabTitle(tab.title);
    await this.router.navigate(['/dashboard', parameters?.dashboardId, tab.id]);
  }

  private computeTabs(): Tab[] {
    return this.store.dataTabs()?.tabs ?? [];
  }

  private computeActiveTabId(): string {
    return this.params()?.tabId ?? '';
  }
}
