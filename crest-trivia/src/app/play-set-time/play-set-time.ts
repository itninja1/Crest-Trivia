import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TimeButton } from '../component/time-button/time-button';
import { Topbar } from '../topbar/topbar';
import { TriviaService } from '../services/trivia.service';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-play-set-time',
  imports: [TimeButton, Topbar],
  templateUrl: './play-set-time.html',
  styleUrl: './play-set-time.css',
})
export class PlaySetTime {
  selectedTime: number = 15;
  leagueName: string = '';
  pageTitle: string = 'PLAY';
  constructor(private router: Router, private soundService: SoundService, private triviaService: TriviaService) {}

  ngOnInit() {
    this.leagueName = this.triviaService.getLeagueName();
  }

  onStartGame() {
    this.soundService.playClicked();
    console.log(`Game started at timer ${this.selectedTime}`);
    this.router.navigate(['/play-start'], {
      queryParams: { timer: this.selectedTime },
    });
  }
  onTimeSelected(time: number) {
    this.soundService.playClicked();
    this.selectedTime = time;
  }

  onSettingsClick() {
    this.soundService.playClicked();
    this.router.navigate(['/settings']);
  }
}
