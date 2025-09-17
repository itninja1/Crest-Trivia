import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
//import { GuessQuestion } from '../models/guess-question.model';
import { ImageChoiceGuess } from '../component/image-choice-guess/image-choice-guess';
import { CommonModule } from '@angular/common';
import { GuessQuestion } from '../../interfaces/guess-question';

@Component({
  selector: 'app-play-start',
  imports: [CommonModule, ImageChoiceGuess],
  templateUrl: './play-start.html',
  styleUrl: './play-start.css',
})
export class PlayStart implements OnInit, OnDestroy {
  @Input() timer: number = 0;
  @Input() leagueId: string = 'PL';

  question!: GuessQuestion;
  score: number = 0;
  secondsLeft: number = 0;
  private timerId?: any;

  //100 pts - for each 1/2 second on answerign question -10 pts capped at max 25;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.timer = +params['timer'] || 60;
      this.leagueId = params['leagueId'] || 'PL';
      this.secondsLeft = this.timer;
      this.loadNext();
      this.startTimer();
      console.log('PlayStart initialized with timer:', this.timer, 'and leagueId:', this.leagueId);
    });
  }

  ngOnDestroy() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  onAnswered(e: { correct: boolean; selectedIndex: number }) {
    if (e.correct) this.score += 10;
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
        this.cdr.detectChanges();
      } else {
        clearInterval(this.timerId);
        this.onTimeUp();
      }
    }, 1000);
  }

  private nextQuestion(): GuessQuestion {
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

  private onTimeUp() {
    this.router.navigate(['/play-end'], {
      queryParams: { score: this.score },
    });
  }
}
