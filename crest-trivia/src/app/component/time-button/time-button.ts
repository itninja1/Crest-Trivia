import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-time-button',
  imports: [],
  templateUrl: './time-button.html',
  styleUrl: './time-button.css',
})
export class TimeButton {
  @Input() time!: number;
  @Input() selected = false;
  @Output() choose = new EventEmitter<number>();

  onClick() {
    this.choose.emit(this.time);
  }
}
