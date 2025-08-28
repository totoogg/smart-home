import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Auth as AuthService } from './services/auth';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { UpperCasePipe } from '@angular/common';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-auth',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    UpperCasePipe,
    ReactiveFormsModule,
  ],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Auth {
  readonly auth = inject(AuthService);
  readonly hide = signal(true);
  readonly formBuilder = inject(NonNullableFormBuilder);

  loginForm = this.formBuilder.group({
    login: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  constructor() {
    this.auth.initialization().catch(() => {
      this.auth.setErrorStatus(null);
    });
  }

  togglePassword(event: MouseEvent): void {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  async onSubmit(): Promise<void> {
    const { login, password } = this.loginForm.getRawValue();

    if (this.loginForm.valid) {
      await lastValueFrom(
        this.auth.login({
          userName: login,
          password,
        }),
      );
    }
  }
}
