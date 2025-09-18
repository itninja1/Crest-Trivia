import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SoundService } from './services/sound.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(private soundService: SoundService){}
  protected readonly title = signal('crest-trivia');
  ngOnInit(){
    this.soundService.playMusic()
  }
}
