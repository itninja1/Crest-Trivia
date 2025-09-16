import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageChoiceGuess } from './image-choice-guess';

describe('ImageChoiceGuess', () => {
  let component: ImageChoiceGuess;
  let fixture: ComponentFixture<ImageChoiceGuess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageChoiceGuess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageChoiceGuess);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
