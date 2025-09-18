import { Component } from '@angular/core';
import { Topbar } from '../topbar/topbar';
import { TriviaService } from '../services/trivia.service';
import Score from '../../interfaces/score';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leaderboard',
  imports: [Topbar, CommonModule],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css'
})
export class Leaderboard {
  constructor(private triviaService: TriviaService){}
  scores: Score[] = [];

  ngOnInit(): void{
    this.triviaService.highscores.subscribe(highscores => this.scores = highscores);
  }

  onReset(): void{
    this.triviaService.resetScores();
  }
}
