import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScoreService {
  private score = 0;
  setScore(value: number) {
    this.score = value;
  }
  getScore(): number {
    return this.score;
  }
}
