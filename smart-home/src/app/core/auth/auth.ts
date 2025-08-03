import { UpperCasePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Auth as AuthService } from './services/auth';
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
  private readonly formBuilder = inject(FormBuilder);
  readonly hide = signal(true);

  constructor() {
    void this.auth.initialization();
  }

  login = this.formBuilder.group({
    login: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  async onSubmit() {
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
