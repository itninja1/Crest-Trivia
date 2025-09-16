import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { GuessQuestion } from '../../../interfaces/guess-question';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-choice-guess',
  imports: [CommonModule],
  templateUrl: './image-choice-guess.html',
  styleUrl: './image-choice-guess.css',
})
export class ImageChoiceGuess implements OnChanges {
  @Input() question!: GuessQuestion;
  @Output() answered = new EventEmitter<{ correct: boolean; selectedIndex: number }>();

  state: 'idle' | 'locked' | 'answered' = 'idle';
  selectedIndex = -1;

  ngOnChanges(): void {
    this.state = 'idle';
    this.selectedIndex = -1;
  }

  onSelect(i: number) {
    if (this.state !== 'idle') return;

    this.selectedIndex = i;
    this.state = 'answered';
    const correct = i === this.question.answerIndex;

    this.answered.emit({ correct, selectedIndex: i });
  }
}
