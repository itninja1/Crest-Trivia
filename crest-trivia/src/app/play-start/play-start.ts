import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { initializeTeamsData, getCachedTeams } from '../utils/game-data.util';
import { Topbar } from '../topbar/topbar';
import { ImageChoiceGuess } from '../component/image-choice-guess/image-choice-guess';
import { CommonModule } from '@angular/common';
import { GuessQuestion } from '../../interfaces/guess-question';
import { SoundService } from '../services/sound.service';
import { ScoreService } from '../services/score.service';

@Component({
  selector: 'app-play-start',
  imports: [CommonModule, ImageChoiceGuess, Topbar],
  templateUrl: './play-start.html',
  styleUrl: './play-start.css',
})
export class PlayStart implements OnInit, OnDestroy {
  @Input() timer: number = 0;

  question!: GuessQuestion;
  score: number = 0;
  secondsLeft: number = 0;
  private timerId?: any;
  pageTitle: string = 'PLAY';
  secondsElapsed: number = 0;
  destroyed: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private soundService: SoundService,
    private scoreService: ScoreService
  ) {}

  ngOnInit() {
    this.scoreService.setScore(0);
    this.route.queryParams.subscribe(async (params) => {
      this.timer = +params['timer'] || 60;
      this.secondsLeft = this.timer;
      await initializeTeamsData();
      this.loadNext();
      this.startTimer();
      console.log('PlayStart initialized with timer:', this.timer);
    });
  }

  ngOnDestroy() {
    this.destroyed = true;
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  onAnswered(e: { correct: boolean; selectedIndex: number }) {
    let scoreWElapsed = 20 * this.secondsElapsed;
    if (e.correct) {
      let scorediff = (160 - (scoreWElapsed < 140 ? scoreWElapsed : 140)) * (60/this.timer)
      this.score += scorediff;
      this.soundService.playCorrect();
    } else {
      this.soundService.playWrong();
    }
    setTimeout(() => this.loadNext(), 520);
  }
  private loadNext() {
    this.question = { ...this.nextQuestion() };
    this.cdr.detectChanges();
  }

  private startTimer() {
    this.timerId = setInterval(() => {
      if (this.secondsLeft > 0) {
        this.secondsLeft--;
        this.secondsElapsed++;
        this.cdr.detectChanges();
      } else {
        clearInterval(this.timerId);
        this.onTimeUp();
      }
    }, 1000);
  }

  private nextQuestion(): GuessQuestion {
    const teams = getCachedTeams();
    this.secondsElapsed = 0;
    console.log('Teams data:', teams);

    if (!teams || teams.length < 4) {
      console.warn('Not enough teams data, using sample questions');
      const sampleQuestions: GuessQuestion[] = [
        {
          svgUrl: 'https://crests.football-data.org/758.svg',
          choices: ['Manchester United', 'Manchester City', 'Liverpool', 'Chelsea'],
          answerIndex: 0,
        },
        {
          svgUrl: 'https://crests.football-data.org/759.svg',
          choices: ['Arsenal', 'Chelsea', 'Tottenham', 'West Ham'],
          answerIndex: 1,
        },
      ];
      return sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
    }

    const correctTeam = teams[Math.floor(Math.random() * teams.length)];
    const wrongTeams = teams
      .filter((team) => team.id !== correctTeam.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const choices = [correctTeam, ...wrongTeams]
      .sort(() => 0.5 - Math.random())
      .map((team) => team.name);

    const answerIndex = choices.indexOf(correctTeam.name);

    return {
      svgUrl: correctTeam.crest,
      choices,
      answerIndex,
    };
  }

  private onTimeUp() {
    if (this.destroyed) return;
    this.scoreService.setScore(this.score);
    this.router.navigate(['/play-end']);
  }
}
