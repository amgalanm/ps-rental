import { Component, inject, OnInit, signal } from '@angular/core';
import { Game } from '../../shared/models/game';
import { GameService } from '../../core/services/game.service';

@Component({
  imports: [],
  selector: 'app-catalog',
  styleUrl: './catalog.scss',
  templateUrl: './catalog.html',
})
export class Catalog implements OnInit {
  protected readonly games = signal<Game[]>([]);

  private gameService = inject(GameService);

  ngOnInit() {
    this.gameService.getGames().subscribe({
      next: games => this.games.set(games),
      error: err => console.error(err),
    });
  }
}
