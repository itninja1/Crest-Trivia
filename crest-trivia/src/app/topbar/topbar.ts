import { Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TriviaService } from '../services/trivia.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topbar',
  imports: [CommonModule],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css'
})
export class Topbar {
  constructor(private triviaService: TriviaService, private router: Router){}
  @Input() home: boolean = true;
  @Input() text: string = "Crest Trivia";
  @Input() imgSrc: (string | undefined) = undefined;
  sound: boolean  = true;
  
  ngOnInit(): void {
    this.triviaService.soundActive.subscribe(sound => this.sound = sound);
  }

  onVolumeToggled(): void {
    this.triviaService.toggleSound();
  }

  onHomeClicked(): void {
    this.router.navigate([""]);
  }
}
