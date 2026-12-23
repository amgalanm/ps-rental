import { Routes } from '@angular/router';
import { Catalog } from './features/catalog/catalog';
import { GameDetails } from './features/game-details/game-details';
import { Login } from './features/account/login/login';
import { Register } from './features/account/register/register';

export const routes: Routes = [
  { path: '', component: Catalog },
  { path: 'games/:id', component: GameDetails },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];
