import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Loading as LoadingComponent } from './shared/components/loading/loading';
import { Modal } from './features/modal/modal';
import { RouterOutlet } from '@angular/router';
import { Store } from './core/state/dashboard-signal-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingComponent, Modal],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly isLoading = inject(Store);
}
