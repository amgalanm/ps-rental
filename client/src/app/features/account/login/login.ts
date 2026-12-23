import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AccountService } from '../../../core/services/account.service';

@Component({
  imports: [
    ReactiveFormsModule, 
    RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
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

    this.accountService.login(email, password).pipe(
      switchMap(() => this.accountService.getUserInfo())
    ).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: () => this.error.set('Неверный email или пароль'),
    });
  }
}
