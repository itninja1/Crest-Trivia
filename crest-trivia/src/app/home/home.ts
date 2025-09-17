import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Topbar } from '../topbar/topbar';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-home',
  imports: [Topbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private router: Router, private soundService: SoundService) {}

  onPlayButton(): void {
    this.soundService.playClicked()
    this.router.navigate(['/play-set-time']);
  }

  onSettingsButton(): void {
    this.soundService.playClicked()
    this.router.navigate(['settings'])
  }

  onScoresButton(): void {
    this.soundService.playClicked()
    this.router.navigate(['scores'])
  }
}
