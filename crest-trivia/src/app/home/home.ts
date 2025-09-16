import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Topbar } from '../topbar/topbar';

@Component({
  selector: 'app-home',
  imports: [Topbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private router: Router) {}

  onPlayButton() {
    this.router.navigate(['/play-set-time']);
  }
}
