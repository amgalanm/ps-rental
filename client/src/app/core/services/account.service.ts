import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { tap, using } from 'rxjs';
import { User } from '../../shared/models/user';

@Injectable({ providedIn: 'root' })
export class AccountService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5041/api/';

  readonly currentUser = signal<User | null>(null);

  login(email: string, password: string) {
    return this.http.post(this.baseUrl + 'login?useCookies=true', { email, password });
  }

  getUserInfo() {
    return this.http.get<User>(this.baseUrl + 'manage/info').pipe(
      tap(user => this.currentUser.set(user))
    );
  }

  logout() {
    return this.http.post(this.baseUrl + 'account/logout', {}).pipe(
      tap(() => this.currentUser.set(null))
    );
  }

  register(email: string, password: string) {
    return this.http.post(this.baseUrl + 'register', {email, password});
  }
}
