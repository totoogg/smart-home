/* eslint-disable @typescript-eslint/unbound-method */
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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
  readonly formBuilder = inject(FormBuilder);

  login = this.formBuilder.group({
    login: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  constructor() {
    this.auth.initialization().catch(() => {
      this.auth.setErrorStatus(null);
    });
  }
  clickEvent(event: MouseEvent): void {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  async onSubmit(): Promise<void> {
    if (this.login.valid) {
      await lastValueFrom(
        this.auth.login({
          userName: this.login.value.login ?? '',
          password: this.login.value.password ?? '',
        }),
      );
    }
  }
}
