import { Component, inject } from '@angular/core';
import { AccountService } from '../../services/account.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  protected accountService = inject(AccountService);
}
