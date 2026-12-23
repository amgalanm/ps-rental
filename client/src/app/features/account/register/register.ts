import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../../core/services/account.service';
import { Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private router = inject(Router);

  protected readonly error = signal<string | null>(null);

  protected form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.invalid) return;

    const { email, password } = this.form.getRawValue();

    this.accountService
      .register(email, password)
      .pipe(
        switchMap(() => this.accountService.login(email, password)),
        switchMap(() => this.accountService.getUserInfo()),
      )
      .subscribe({
        next: () => this.router.navigateByUrl('/'),
        error: err => this.error.set(this.getErrorMessage(err)),
      });
  }

  private getErrorMessage(err: HttpErrorResponse) {
    const codes = Object.keys(err.error?.errors ?? {});

    if (codes.includes('DuplicateUserName')) return 'Этот email уже зарегистрирован';

    if (codes.some((code) => code.startsWith('Password')))
      return 'Пароль: минимум 6 символов, заглавная и строчная латинские буквы, цифра и спецсимвол';

    return 'Не удалось зарегистрироваться';
  }
}
