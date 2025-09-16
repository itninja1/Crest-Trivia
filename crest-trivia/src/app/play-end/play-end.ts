import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-play-end',
  imports: [],
  templateUrl: './play-end.html',
  styleUrl: './play-end.css',
})
export class PlayEnd implements OnInit {
  @Input() score: number = 0;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.score = +params['score'] || 0;
    });
  }

  onPlayClick() {
    this.router.navigate(['/play-set-time']);
  }
}
