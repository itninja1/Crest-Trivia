import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlaySetTime } from './play-set-time/play-set-time';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlaySetTime],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('crest-trivia');
}
