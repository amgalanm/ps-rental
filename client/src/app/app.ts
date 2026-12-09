import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameService } from './core/services/game.service';
import { Game } from './shared/models/game';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('PS Rental');
  protected readonly games = signal<Game[]>([]);

  private gameService = inject(GameService);

  ngOnInit() {
    this.gameService.getGames().subscribe({
      next: games => this.games.set(games),
      error: err => console.error(err),
    });
  }
}
