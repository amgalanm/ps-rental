import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Game } from '../../shared/models/game';

@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5041/api/';

  getGames() {
    return this.http.get<Game[]>(this.baseUrl + 'games');
  }

  getGame(id:number) {
    return this.http.get<Game>(`${this.baseUrl}games/${id}`);
  }
}
