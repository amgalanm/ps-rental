import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { Game } from '../../shared/models/game';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-game-details',
  styleUrl: './game-details.scss',
  templateUrl: './game-details.html',
})
export class GameDetails implements OnInit {
  protected readonly game = signal<Game | null>(null);

  private route = inject(ActivatedRoute);
  private gameService = inject(GameService);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.gameService.getGame(id).subscribe({
      next: game => this.game.set(game),
      error: err => console.error(err)
    });
  }
}
