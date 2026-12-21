import { Routes } from '@angular/router';
import { Catalog } from './features/catalog/catalog';
import { GameDetails } from './features/game-details/game-details';
import { Login } from './features/account/login/login';

export const routes: Routes = [
  { path: '', component: Catalog },
  { path: 'games/:id', component: GameDetails },
  { path: 'login', component: Login },
];
