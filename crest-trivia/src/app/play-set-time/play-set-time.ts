import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TimeButton } from '../component/time-button/time-button';
import { Topbar } from '../topbar/topbar';
import { getLeague } from '../services/trivia.service';
import { getLeagueNameFromId } from '../services/game-logic';

@Component({
  selector: 'app-play-set-time',
  imports: [TimeButton, Topbar],
  templateUrl: './play-set-time.html',
  styleUrl: './play-set-time.css',
})
export class PlaySetTime {
  selectedTime: number = 15;
  leagueId: string = '';
  pageTitle: string = 'PLAY';
  constructor(private router: Router) {}

  ngOnInit() {
    this.leagueId = getLeagueNameFromId(getLeague());
  }

  onStartGame() {
    console.log(`Game started at timer ${this.selectedTime}`);
    this.router.navigate(['/play-start'], {
      queryParams: { timer: this.selectedTime },
    });
  }
  onTimeSelected(time: number) {
    this.selectedTime = time;
  }

  onSettingsClick() {
    console.log('Settings clicked');
  }
}
