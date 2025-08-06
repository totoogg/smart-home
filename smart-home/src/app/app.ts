import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Loading } from './core/services/loading';
import { Loading as LoadingComponent } from './shared/components/loading/loading';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly isLoading = inject(Loading);
}
