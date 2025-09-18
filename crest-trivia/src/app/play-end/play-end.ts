import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TriviaService } from '../services/trivia.service';
import { Topbar } from '../topbar/topbar';
import { CommonModule } from '@angular/common';
import { SoundService } from '../services/sound.service';
import { ScoreService } from '../services/score.service';

@Component({
  selector: 'app-play-end',
  imports: [FormsModule, Topbar, CommonModule],
  templateUrl: './play-end.html',
  styleUrl: './play-end.css',
})
export class PlayEnd implements OnInit {
  @Input() score: number = 0;
  name: string = '';
  isOkButtonDisabled: boolean = false;
  pageTitle: string = 'Game Over';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private triviaService: TriviaService,
    private soundService: SoundService,
    private scoreService: ScoreService
  ) {}

  ngOnInit() {
    this.score = this.scoreService.getScore();
    this.route.queryParams.subscribe((params) => {
      this.name = this.triviaService.getLastUsedName();
      this.isOkButtonDisabled = false;
    });
  }

  onPlayClick() {
    this.soundService.playClicked();
    this.router.navigate(['/play-set-time']);
  }

  onOkClick() {
    this.soundService.playClicked();
    if (this.name.trim() && !this.isOkButtonDisabled) {
      this.triviaService.updateScores({ name: this.name.trim(), points: this.score });
      this.isOkButtonDisabled = true;
    }
  }
}
