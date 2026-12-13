import { Component, inject, OnInit, signal } from '@angular/core';
import { Game } from '../../shared/models/game';
import { GameService } from '../../core/services/game.service';
import { GameCard } from '../../shared/components/game-card/game-card';

@Component({
  imports: [
    GameCard
  ],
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
