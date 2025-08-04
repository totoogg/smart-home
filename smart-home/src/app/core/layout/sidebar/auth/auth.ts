import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Profile } from '../../../services/profile';
import { Auth as AuthServes } from '../../../auth/services/auth';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-auth',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Auth {
  profile = inject(Profile);
  auth = inject(AuthServes);
}
