import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TimeButton } from '../component/time-button/time-button';

@Component({
  selector: 'app-play-set-time',
  imports: [TimeButton],
  templateUrl: './play-set-time.html',
  styleUrl: './play-set-time.css',
})
export class PlaySetTime {
  selectedTime: number = 15;
  @Input() leagueId: string = '';

  constructor(private router: Router) {}

  onStartGame() {
    console.log(`Game started at timer ${this.selectedTime}`);
    this.router.navigate(['/play-start'], {
      queryParams: { timer: this.selectedTime, leagueId: this.leagueId },
    });
  }
  onTimeSelected(time: number) {
    this.selectedTime = time;
  }

  onSettingsClick() {
    console.log('Settings clicked');
  }
}
